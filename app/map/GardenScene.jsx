"use client";

import { Component, Suspense, useCallback, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Raycaster, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";

// Map frame in glTF units (R1 D10): X -7.2..7.2, Z -8..8. The camera looks straight down with
// up = (0, 0, -1), so screen right = +X and screen down = +Z.
const HALF_W = 7.2;
const HALF_D = 8;
const FRAME_W = HALF_W * 2;
const FRAME_D = HALF_D * 2;
const TAN = Math.tan(((30 / 2) * Math.PI) / 180);

const clamp = (value, lo, hi) => Math.min(hi, Math.max(lo, value));
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("The 3D garden failed to load:", error);
    this.props.onError?.(error);
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function Garden({
  places,
  stageRef,
  markerRefs,
  focus,
  zoomCommand,
  draggedRef,
  onReady,
  onZoomState,
  onCameraMove,
}) {
  const gltf = useLoader(GLTFLoader, "/models/map/garden.glb", (loader) => {
    const draco = new DRACOLoader();
    draco.setDecoderPath("/draco/");
    loader.setDRACOLoader(draco);
  });
  const { camera, size, invalidate } = useThree();

  // The view lives in refs: the camera is driven imperatively, so a pan never re-renders.
  const view = useRef({ x: 0, z: 0, h: 0 });
  const h0Ref = useRef(0);
  const animRef = useRef(0);
  const readyRef = useRef(false);
  const zoomRef = useRef({ canIn: null, canOut: null });
  const projected = useMemo(() => new Vector3(), []);

  const apply = useCallback(() => {
    const v = view.current;
    camera.up.set(0, 0, -1);
    camera.position.set(v.x, v.h, v.z);
    camera.lookAt(v.x, 0, v.z);
    invalidate();
  }, [camera, invalidate]);

  // Keep the view inside the frame and between the zoom limits (R1 Appendix D.3).
  const clampView = useCallback(() => {
    const v = view.current;
    const h0 = h0Ref.current;
    v.h = clamp(v.h, h0 / 6, h0);
    const halfH = v.h * TAN;
    const halfW = halfH * (size.width / size.height);
    v.x = halfW >= HALF_W ? 0 : clamp(v.x, -HALF_W + halfW, HALF_W - halfW);
    v.z = halfH >= HALF_D ? 0 : clamp(v.z, -HALF_D + halfH, HALF_D - halfH);
  }, [size]);

  const emitZoom = useCallback(() => {
    const h0 = h0Ref.current;
    if (!h0) return;
    const next = {
      canIn: view.current.h > (h0 / 6) * 1.001,
      canOut: view.current.h < h0 / 1.001,
    };
    if (zoomRef.current.canIn === next.canIn && zoomRef.current.canOut === next.canOut) {
      return;
    }
    zoomRef.current = next;
    onZoomState?.(next);
  }, [onZoomState]);

  const worldPerPixel = useCallback(
    (h) => (2 * h * TAN) / size.height,
    [size],
  );

  const cancelAnim = useCallback(() => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = 0;
    }
  }, []);

  const settle = useCallback(
    (notify) => {
      clampView();
      apply();
      emitZoom();
      if (notify) onCameraMove?.();
    },
    [apply, clampView, emitZoom, onCameraMove],
  );

  // Zoom about a point of the stage: that ground point stays under the pointer.
  const zoomAt = useCallback(
    (px, py, newH, notify = true) => {
      const v = view.current;
      const dx = px - size.width / 2;
      const dy = py - size.height / 2;
      const before = worldPerPixel(v.h);
      const gx = v.x + dx * before;
      const gz = v.z + dy * before;
      v.h = clamp(newH, h0Ref.current / 6, h0Ref.current);
      const after = worldPerPixel(v.h);
      v.x = gx - dx * after;
      v.z = gz - dy * after;
      settle(notify);
    },
    [settle, size, worldPerPixel],
  );

  const animateTo = useCallback(
    (to, duration, notify = true) => {
      cancelAnim();
      const reduce =
        typeof matchMedia === "function" &&
        matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        view.current = { ...to };
        settle(notify);
        return;
      }
      const from = { ...view.current };
      const start = performance.now();
      const step = () => {
        const t = clamp((performance.now() - start) / duration, 0, 1);
        const e = easeInOutCubic(t);
        view.current.x = from.x + (to.x - from.x) * e;
        view.current.z = from.z + (to.z - from.z) * e;
        view.current.h = from.h + (to.h - from.h) * e;
        settle(notify);
        animRef.current = t < 1 ? requestAnimationFrame(step) : 0;
      };
      animRef.current = requestAnimationFrame(step);
    },
    [cancelAnim, settle],
  );

  // Whole garden first (R1 D1); a resize that kept the whole-garden height keeps it.
  useEffect(() => {
    const h0 =
      Math.max(FRAME_D, FRAME_W / (size.width / size.height)) / (2 * TAN);
    const previous = h0Ref.current;
    h0Ref.current = h0;
    if (!previous) view.current = { x: 0, z: 0, h: h0 };
    else if (Math.abs(view.current.h - previous) < 1e-6) view.current.h = h0;
    settle(false);
  }, [settle, size]);

  // Wheel zooms toward the cursor and never scrolls the page (R1 D14).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const onWheel = (event) => {
      event.preventDefault();
      cancelAnim();
      const rect = stage.getBoundingClientRect();
      const delta =
        event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1);
      zoomAt(
        event.clientX - rect.left,
        event.clientY - rect.top,
        view.current.h * Math.exp(delta * 0.0015),
      );
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [cancelAnim, stageRef, zoomAt]);

  // One pointer pans, two pinch-zoom.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const pointers = new Map();
    let moved = 0;
    let lastDistance = 0;
    let lastMid = null;

    const local = (event) => {
      const rect = stage.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const onDown = (event) => {
      if (event.target.closest?.(".explore-marker, .explore-zoom")) return;
      cancelAnim();
      pointers.set(event.pointerId, local(event));
      if (pointers.size === 1) {
        moved = 0;
        if (draggedRef) draggedRef.current = false;
      }
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        lastDistance = Math.hypot(a.x - b.x, a.y - b.y);
        lastMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      }
      stage.setPointerCapture?.(event.pointerId);
    };

    const onMove = (event) => {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      const current = local(event);
      pointers.set(event.pointerId, current);
      const v = view.current;
      const w = worldPerPixel(v.h);

      if (pointers.size === 1) {
        const dx = current.x - previous.x;
        const dy = current.y - previous.y;
        moved += Math.hypot(dx, dy);
        if (moved > 6 && draggedRef) draggedRef.current = true;
        v.x -= dx * w;
        v.z -= dy * w;
        settle(true);
        return;
      }

      const [a, b] = [...pointers.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (draggedRef) draggedRef.current = true;
      if (lastMid) {
        v.x -= (mid.x - lastMid.x) * w;
        v.z -= (mid.y - lastMid.y) * w;
      }
      lastMid = mid;
      if (lastDistance > 0 && distance > 0) {
        zoomAt(mid.x, mid.y, v.h * (lastDistance / distance));
      } else {
        settle(true);
      }
      lastDistance = distance;
    };

    const onUp = (event) => {
      pointers.delete(event.pointerId);
      stage.releasePointerCapture?.(event.pointerId);
      if (pointers.size < 2) {
        lastDistance = 0;
        lastMid = null;
      }
    };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    return () => {
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [cancelAnim, draggedRef, settle, stageRef, worldPerPixel, zoomAt]);

  // The +/- pill zooms x1.5 about the centre.
  useEffect(() => {
    if (!zoomCommand) return;
    const v = view.current;
    animateTo(
      { x: v.x, z: v.z, h: zoomCommand.dir === "in" ? v.h / 1.5 : v.h * 1.5 },
      250,
    );
    // Only a new command moves the camera; the view itself lives in a ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomCommand]);

  // A list click (and, from T6, ?place=) eases to the place at h0 / 3.
  useEffect(() => {
    if (!focus) return;
    const place = places.find((entry) => entry.id === focus.placeId);
    if (!place) return;
    animateTo(
      {
        x: place.x * FRAME_W - HALF_W,
        z: place.y * FRAME_D - HALF_D,
        h: h0Ref.current / 3,
      },
      600,
      focus.silent !== true,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  useEffect(() => cancelAnim, [cancelAnim]);

  // Ground points: the terrain height under each place, ray-cast once after the load.
  const points = useMemo(() => {
    const raycaster = new Raycaster();
    const down = new Vector3(0, -1, 0);
    return places.map((place) => {
      const x = place.x * FRAME_W - HALF_W;
      const z = place.y * FRAME_D - HALF_D;
      raycaster.set(new Vector3(x, 50, z), down);
      const hit = raycaster.intersectObject(gltf.scene, true)[0];
      return { id: place.id, point: new Vector3(x, hit ? hit.point.y : 0, z) };
    });
  }, [gltf, places]);

  // The markers are DOM buttons, so they are projected every rendered frame (R1 D13).
  useFrame(() => {
    const w = size.width;
    const h = size.height;
    for (const entry of points) {
      const el = markerRefs.current?.get(entry.id);
      if (!el) continue;
      projected.copy(entry.point).project(camera);
      const px = ((projected.x + 1) / 2) * w;
      const py = ((1 - projected.y) / 2) * h;
      el.style.transform = `translate(${px - 16}px, ${py - 16}px)`;
      el.style.visibility =
        px < -16 || px > w + 16 || py < -16 || py > h + 16 ? "hidden" : "visible";
    }
    if (!readyRef.current) {
      readyRef.current = true;
      onReady?.();
    }
  });

  return <primitive object={gltf.scene} />;
}

// The 3D garden (R1 Appendix D.3). The GLB is already in frame units, so it is dropped in
// without a transform; the camera looks straight down and never rotates.
export default function GardenScene({ onError, ...props }) {
  return (
    <SceneErrorBoundary onError={onError}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.75]}
        flat
        gl={{ antialias: true, alpha: true }}
        camera={{ fov: 30, near: 0.1, far: 200, position: [0, 30, 0] }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        {/* Tuned to the top-down render; no yellow wash over the map (R1 D27). */}
        <hemisphereLight args={["#ffffff", "#3d4a2c", 1.1]} />
        <directionalLight position={[-2.9, 8.2, 5.0]} intensity={2.2} />
        <Suspense fallback={null}>
          <Garden {...props} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}

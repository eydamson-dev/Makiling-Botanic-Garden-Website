"use client";

import {
  Component,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Box3, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { track } from "../lib/analytics";

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("3D model failed to load:", error);
    this.props.onError?.();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function Controls({ center, distance, resetToken, cameraPosition }) {
  const { camera, gl } = useThree();
  const controls = useMemo(
    () => new OrbitControls(camera, gl.domElement),
    [camera, gl],
  );

  useEffect(() => {
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = Math.max(0.8, distance * 0.45);
    controls.maxDistance = distance * 3;
    controls.target.copy(center);
    controls.update();
    return () => controls.dispose();
  }, [center, controls, distance]);

  useEffect(() => {
    if (!resetToken) return;
    camera.position.copy(cameraPosition);
    controls.target.copy(center);
    controls.update();
  }, [camera, cameraPosition, center, controls, resetToken]);

  useFrame(() => controls.update());
  return null;
}

function ModelScene({
  model,
  hotspots,
  hotspotRefs,
  onReady,
  resetToken,
  cameraState,
}) {
  const gltf = useLoader(GLTFLoader, model.src, (loader) => {
    const draco = new DRACOLoader();
    draco.setDecoderPath("/draco/");
    loader.setDRACOLoader(draco);
  });

  const { camera, gl } = useThree();
  const [frame, setFrame] = useState(null);

  const object = useMemo(() => {
    const scene = gltf.scene;
    scene.rotation.y = (Number(model.rotationY) * Math.PI) / 180;
    scene.scale.setScalar(Number(model.scale) || 1);
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });
    return scene;
  }, [gltf, model.rotationY, model.scale]);

  useLayoutEffect(() => {
    const box = new Box3().setFromObject(object);
    if (box.isEmpty()) return;
    const center = box.getCenter(new Vector3());
    const size = box.getSize(new Vector3());
    const radius = Math.max(size.x, size.y, size.z) / 2 || 0.5;
    const fov = (camera.fov * Math.PI) / 180;
    const distance = (radius / Math.tan(fov / 2)) * 1.1;
    const position = new Vector3(
      center.x + distance * 0.38,
      center.y + distance * 0.22,
      center.z + distance,
    );
    camera.position.copy(position);
    camera.lookAt(center);
    camera.updateProjectionMatrix();

    const anchors = hotspots.map((hotspot) => {
      const point = new Vector3(
        box.min.x + hotspot.x * size.x,
        box.min.y + hotspot.y * size.y,
        box.min.z + hotspot.z * size.z,
      );
      return { id: hotspot.id, point };
    });

    setFrame({ center, distance, position, anchors });
    cameraState.current = { position, center, distance };
  }, [camera, cameraState, hotspots, object]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useFrame(() => {
    if (!frame) return;
    const width = gl.domElement.clientWidth;
    const height = gl.domElement.clientHeight;
    for (const anchor of frame.anchors) {
      const el = hotspotRefs.current.get(String(anchor.id));
      if (!el) continue;
      const projected = anchor.point.clone().project(camera);
      const visible = projected.z < 1;
      const x = (projected.x * 0.5 + 0.5) * width;
      const y = (-projected.y * 0.5 + 0.5) * height;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.opacity = visible ? "1" : "0";
      el.style.pointerEvents = visible ? "auto" : "none";
    }
  });

  return (
    <>
      <ambientLight intensity={1.35} />
      <hemisphereLight intensity={0.9} groundColor="#202e13" />
      <directionalLight position={[3.5, 6, 4]} intensity={2.6} />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} />
      <group>
        <primitive object={object} />
      </group>
      {frame ? (
        <Controls
          center={frame.center}
          distance={frame.distance}
          resetToken={resetToken}
          cameraPosition={frame.position}
        />
      ) : null}
    </>
  );
}

// 3D species viewer: the Map2 profile dialog, the /species pop-up and the /map preview
// window (R1 T6). Hotspots are DOM buttons projected from model space so they remain
// keyboard-accessible. `hint={false}` drops the bottom hint line (R1 D.6: the 295px
// preview window has no room for it).
export default function ModelViewer({ model, hotspots = [], hint = true, plantId = null, surface = null }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [resetToken, setResetToken] = useState(0);
  const hotspotRefs = useRef(new Map());
  const cameraState = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    setReady(false);
    setFailed(false);
  }, [model?.src]);

  // model_view once per loaded model (A2 AD3); surface tells the map preview from the pop-up.
  useEffect(() => {
    if (ready) track("model_view", { plant_id: plantId, surface });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  if (!model) return null;

  return (
    <div className="map2-viewer">
      <div className="map2-viewer__stage" ref={stageRef}>
        {failed && model.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="map2-viewer__poster"
            src={model.poster}
            alt=""
          />
        ) : (
          <ModelErrorBoundary
            onError={() => {
              setFailed(true);
              setReady(false);
              track("model_error", { plant_id: plantId, surface });
            }}
          >
            <Canvas
              dpr={[1, 2]}
              camera={{ fov: 42, near: 0.01, far: 100 }}
              gl={{ antialias: true, alpha: true }}
              onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
              }}
            >
              <Suspense fallback={null}>
                <ModelScene
                  model={model}
                  hotspots={hotspots}
                  hotspotRefs={hotspotRefs}
                  onReady={() => setReady(true)}
                  resetToken={resetToken}
                  cameraState={cameraState}
                />
              </Suspense>
            </Canvas>
          </ModelErrorBoundary>
        )}

        {!ready && !failed && model.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="map2-viewer__poster" src={model.poster} alt="" />
        ) : null}
        {!ready && !failed ? (
          <p className="map2-viewer__loading" role="status">
            Loading the 3D model…
          </p>
        ) : null}
        {failed ? (
          <p className="map2-viewer__error" role="status">
            This model could not be loaded. Please try again later.
          </p>
        ) : null}

        <div className="map2-hotspots" aria-label="Model hotspots">
          {hotspots.map((hotspot) => (
            <button
              key={hotspot.id}
              type="button"
              ref={(el) => {
                if (el) hotspotRefs.current.set(String(hotspot.id), el);
                else hotspotRefs.current.delete(String(hotspot.id));
              }}
              className={`map2-hotspot${
                activeHotspot?.id === hotspot.id ? " is-active" : ""
              }`}
              style={{ left: -9999, top: -9999, opacity: 0 }}
              onClick={(event) => {
                const element = event.currentTarget;
                const x = Number.parseFloat(element.style.left) || 0;
                const y = Number.parseFloat(element.style.top) || 0;
                const stageWidth = stageRef.current?.clientWidth || 0;
                const half = stageWidth ? Math.min(150, stageWidth / 2) : 0;
                const left = stageWidth
                  ? Math.min(Math.max(x, half), stageWidth - half)
                  : x;
                setActiveHotspot({ ...hotspot, left, top: y });
              }}
            >
              <span className="map2-hotspot__dot" aria-hidden="true" />
              <span className="map2-hotspot__text">{hotspot.label}</span>
            </button>
          ))}
        </div>

        <div className="map2-viewer__tools">
          <button
            type="button"
            className="map2-btn map2-btn--small"
            onClick={() => setResetToken((value) => value + 1)}
          >
            Reset view
          </button>
        </div>

        {activeHotspot ? (
          <div
            className={`map2-hotspot-card${
              activeHotspot.top < 170 ? " map2-hotspot-card--below" : ""
            }`}
            style={{ left: activeHotspot.left, top: activeHotspot.top }}
            role="status"
          >
            <p className="map2-hotspot-card__label">{activeHotspot.label}</p>
            <p className="map2-hotspot-card__text">
              {activeHotspot.description}
            </p>
            <button
              type="button"
              className="map2-hotspot-card__close"
              onClick={() => setActiveHotspot(null)}
              aria-label="Close hotspot"
            >
              ×
            </button>
          </div>
        ) : null}

        {hint ? (
          <p className="map2-viewer__hint">
            Drag to rotate · scroll or pinch to zoom · tap a hotspot
          </p>
        ) : null}
      </div>
    </div>
  );
}

"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

// Admin save notifications ("toasts").
//
// Every mutating admin form reports its outcome here so a save is never silent:
// - forms driven by useActionState render <SaveToast state={state} />;
// - actions that redirect (create/delete) pass a `?notice=` code and the
//   destination page announces it via <FlashToast />, then strips the param.
//
// The provider is a client component rendered by the (server) AdminShell; the
// admin forms nested below it are client components, so they can consume the
// context across the boundary.

const ToastContext = createContext(() => {});

// Codes handed over in the URL by redirecting actions.
const NOTICES = {
  "species-added": "Species added.",
  "species-deleted": "Species deleted.",
  "faq-deleted": "FAQ deleted.",
  "place-added": "Place added.",
  "place-added-moved": "Place added. Plants from other places were moved here.",
  "place-deleted": "Place deleted.",
};

let nextId = 0;

export default function AdminToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, tone = "success") => {
    const text = String(message ?? "").trim();
    if (!text) return;
    setToasts((list) => [...list, { id: ++nextId, message: text, tone }]);
  }, []);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}

      <div className="admin-toasts">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onDismiss={dismiss} />
        ))}
      </div>

      <Suspense fallback={null}>
        <FlashToast />
      </Suspense>
    </ToastContext.Provider>
  );
}

// Access the notify function from any admin client component.
export function useAdminToast() {
  return useContext(ToastContext);
}

// Renders nothing; surfaces a useActionState result as a toast. The state
// object identity changes on every completed action, so a repeat save announces
// again and re-renders do not.
export function SaveToast({ state }) {
  const notify = useAdminToast();
  const announced = useRef(null);

  useEffect(() => {
    if (!state || announced.current === state) return;
    announced.current = state;
    if (state.message) {
      notify(state.message, state.ok === false ? "error" : "success");
    } else if (state.error) {
      notify(state.error, "error");
    }
  }, [state, notify]);

  return null;
}

// Announces a redirecting action's outcome from the `?notice=` query param and
// then removes the param, so a reload does not repeat the notification.
function FlashToast() {
  const notify = useAdminToast();
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const notice = params.get("notice");
  const announced = useRef(null);

  useEffect(() => {
    if (!notice || announced.current === notice) return;
    announced.current = notice;

    const message = NOTICES[notice];
    if (message) notify(message, "success");

    const remaining = new URLSearchParams(params);
    remaining.delete("notice");
    const query = remaining.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [notice, notify, params, pathname, router]);

  return null;
}

function Toast({ id, message, tone, onDismiss }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(id), 4500);
    return () => window.clearTimeout(timer);
  }, [id, onDismiss]);

  return (
    <div
      className={`admin-toast admin-toast--${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <span className="admin-toast__icon" aria-hidden="true">
        {tone === "error" ? "!" : "✓"}
      </span>
      <p className="admin-toast__text">{message}</p>
      <button
        className="admin-toast__close"
        type="button"
        onClick={() => onDismiss(id)}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

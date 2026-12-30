
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HelmetProvider } from "react-helmet-async";
import { Toaster, toast, resolveValue } from "react-hot-toast";

import App from "./App.jsx";
import { store } from "./store/store";

import "./index.css";
import "./styles/toast.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function CustomToast({ t }) {
  const labels = {
    success: "Successfully completed",
    error: "Something went wrong",
    loading: "Please wait",
    blank: "Notification",
    custom: "Notification",
  };

  const status = labels[t.type] || "Notification";

  return (
    <div
      className={`souk-toast-card souk-toast-${t.type}`}
      data-visible={t.visible}
      role={t.ariaProps.role}
      aria-live={t.ariaProps["aria-live"]}
    >
      <div className="souk-toast-accent" />

      <div className="souk-toast-icon-wrap">
        {t.type === "loading" ? (
          <span className="souk-toast-spinner" />
        ) : t.type === "error" ? (
          <span className="souk-toast-icon">!</span>
        ) : t.type === "success" ? (
          <span className="souk-toast-icon">✓</span>
        ) : (
          <span className="souk-toast-icon">i</span>
        )}
      </div>

      <div className="souk-toast-content">
        <span className="souk-toast-label">{status}</span>
        <div className="souk-toast-message">
          {resolveValue(t.message, t)}
        </div>
      </div>

      <button
        type="button"
        className="souk-toast-close"
        onClick={() => toast.dismiss(t.id)}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <Provider store={store}>
        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={12}
          containerStyle={{
            top: 88,
            right: 20,
            zIndex: 999999,
          }}
          toastOptions={{
            duration: 3500,
            success: {
              duration: 3200,
            },
            error: {
              duration: 4500,
            },
            loading: {
              duration: Infinity,
            },
          }}
        >
          {(t) => <CustomToast t={t} />}
        </Toaster>

        <App />
      </Provider>
    </HelmetProvider>
  </StrictMode>
);

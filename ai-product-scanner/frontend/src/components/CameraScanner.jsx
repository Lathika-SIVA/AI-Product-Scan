import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { X, Camera, Loader2 } from "lucide-react";

export default function CameraScanner({ open, onOpenChange, onScan }) {
  const [error, setError] = useState(null);
  const [initializing, setInitializing] = useState(false);
  const scannerRef = useRef(null);

  useEffect(() => {
    let timeout;
    let cancelled = false;

    const stop = () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch(() => {});
        scannerRef.current = null;
      }
    };

    if (open) {
      setInitializing(true);
      setError(null);
      timeout = setTimeout(() => {
        if (cancelled) return;
        const el = document.getElementById("qr-reader");
        if (!el) { setInitializing(false); setError("Scanner failed to load. Try again."); return; }

        const scanner = new Html5Qrcode("qr-reader");
        scannerRef.current = scanner;
        scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (text) => {
            stop();
            onScan(text);
            onOpenChange(false);
          },
          () => {}
        ).then(() => { if (!cancelled) setInitializing(false); })
         .catch(() => { if (!cancelled) { setInitializing(false); setError("Camera permission denied. Please allow access."); } });
      }, 150);
    } else {
      stop();
    }

    return () => { cancelled = true; clearTimeout(timeout); stop(); };
  }, [open]);

  if (!open) return null;

  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 };
  const modal = { background: "#161b22", borderRadius: 24, overflow: "hidden", width: "100%", maxWidth: 420, border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 24px 64px rgba(0,0,0,0.6)" };

  return (
    <div style={overlay} onClick={() => onOpenChange(false)}>
      <div style={modal} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 18 }}>
            <Camera style={{ width: 20, height: 20, color: "#8b5cf6" }} /> Scan Barcode
          </div>
          <button onClick={() => onOpenChange(false)} style={{ background: "none", border: "none", color: "#8b949e", cursor: "pointer", padding: 4 }}>
            <X style={{ width: 20, height: 20 }} />
          </button>
        </div>

        <div style={{ position: "relative", minHeight: 320, background: "#000" }}>
          {initializing && (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#161b22", zIndex: 10 }}>
              <Loader2 style={{ width: 32, height: 32, color: "#8b5cf6", marginBottom: 12, animation: "spin 1s linear infinite" }} />
              <p style={{ color: "#8b949e" }}>Accessing camera...</p>
              <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            </div>
          )}
          {error ? (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#161b22", zIndex: 10, padding: 24, textAlign: "center" }}>
              <X style={{ width: 40, height: 40, color: "#f85149", marginBottom: 12 }} />
              <p style={{ color: "#f85149", fontWeight: 600, marginBottom: 8 }}>Camera Error</p>
              <p style={{ color: "#8b949e", fontSize: 14 }}>{error}</p>
            </div>
          ) : null}
          <div id="qr-reader" style={{ width: "100%" }} />
        </div>

        <div style={{ padding: "14px 20px", borderTop: "1px solid rgba(255,255,255,0.1)", textAlign: "center", color: "#8b949e", fontSize: 14 }}>
          Point your camera at a barcode to scan automatically.
        </div>
      </div>
    </div>
  );
}
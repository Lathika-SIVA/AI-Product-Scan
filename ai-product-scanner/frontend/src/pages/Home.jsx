import React, { useState } from "react";
import { Search, ScanLine, Loader2, Sparkles, AlertCircle } from "lucide-react";
import CameraScanner from "../components/CameraScanner";
import AnalysisResult from "../components/AnalysisResult";

const PRODUCT_TYPES = [
  { id: null, label: "Any Type" },
  { id: "food", label: "Food & Beverage" },
  { id: "medicine", label: "Medicine" },
  { id: "skincare", label: "Skincare" },
  { id: "clothes", label: "Apparel" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [productType, setProductType] = useState(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const analyze = async (q, ingredients) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const res = await fetch("/api/products/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, productType, ingredients }),
      });
      const data = await res.json();
      setAnalysis(data);
    } catch {
      setError("Failed to analyze product. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    analyze(query.trim());
  };

  const handleScan = async (barcode) => {
    setQuery(barcode);
    try {
      const res = await fetch(`/api/products/lookup?barcode=${barcode}`);
      const data = await res.json();
      if (data.found && data.productName) {
        setQuery(data.productName);
        analyze(data.productName, data.ingredients);
      } else {
        analyze(barcode);
      }
    } catch {
      analyze(barcode);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d1117", color: "#e6edf3", fontFamily: "Inter, sans-serif" }}>
      {/* Hero */}
      <div style={{ position: "relative", padding: "80px 24px 48px", textAlign: "center", overflow: "hidden" }}>
        {/* Gradient orbs */}
        <div style={{ position: "absolute", top: "-10%", left: "-10%", width: "40%", height: "40%", borderRadius: "50%", background: "rgba(139,92,246,0.2)", filter: "blur(120px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-10%", right: "-10%", width: "50%", height: "50%", borderRadius: "50%", background: "rgba(59,130,246,0.2)", filter: "blur(120px)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 999, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.4)", marginBottom: 24, fontSize: 14, fontWeight: 600 }}>
            ⚡ Powered by AI
          </div>

          <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: 16, color: "#fff" }}>
            Know exactly what you're{" "}
            <span style={{ background: "linear-gradient(90deg, #8b5cf6, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              putting in your body.
            </span>
          </h1>

          <p style={{ color: "#8b949e", fontSize: 18, marginBottom: 40, maxWidth: 600, margin: "0 auto 40px" }}>
            Your AI health advisor — scan any product and get instant insights
          </p>

          {/* Feature pills */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginBottom: 40 }}>
            {["📷 Barcode Scanner", "🧠 AI Analysis", "🌐 18 Languages"].map(f => (
              <span key={f} style={{ padding: "8px 16px", borderRadius: 999, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", fontSize: 14, fontWeight: 600 }}>{f}</span>
            ))}
          </div>

          {/* Search card */}
          <div style={{ maxWidth: 680, margin: "0 auto", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: 20 }}>
            <form onSubmit={handleSearch} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                <Search style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#8b949e", width: 20, height: 20 }} />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Enter product name or barcode..."
                  disabled={isAnalyzing}
                  style={{ width: "100%", padding: "14px 14px 14px 44px", background: "#161b22", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, color: "#e6edf3", fontSize: 16, outline: "none" }}
                />
              </div>
              <button type="button" onClick={() => setScannerOpen(true)}
                style={{ padding: "14px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
                <ScanLine style={{ width: 20, height: 20 }} /> Scan
              </button>
              <button type="submit" disabled={!query.trim() || isAnalyzing}
                style={{ padding: "14px 28px", background: "linear-gradient(135deg, #8b5cf6, #3b82f6)", border: "none", borderRadius: 16, color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer", boxShadow: "0 0 20px rgba(139,92,246,0.4)", opacity: (!query.trim() || isAnalyzing) ? 0.5 : 1 }}>
                {isAnalyzing ? "Analyzing..." : "Analyze"}
              </button>
            </form>

            {/* Type filter */}
            <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <span style={{ color: "#8b949e", fontSize: 13, fontWeight: 600 }}>Filter:</span>
              {PRODUCT_TYPES.map(t => (
                <button key={t.label} onClick={() => setProductType(t.id)}
                  style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid", fontSize: 13, fontWeight: 500, cursor: "pointer", background: productType === t.id ? "linear-gradient(135deg,#8b5cf6,#3b82f6)" : "transparent", borderColor: productType === t.id ? "transparent" : "rgba(255,255,255,0.1)", color: "#e6edf3" }}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div style={{ marginTop: 16, color: "#f85149", display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
              <AlertCircle style={{ width: 18, height: 18 }} /> {error}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <main style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px 80px" }}>
        {isAnalyzing && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ width: 64, height: 64, border: "4px solid rgba(139,92,246,0.2)", borderTopColor: "#8b5cf6", borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto 20px" }} />
            <p style={{ color: "#8b949e", fontSize: 18 }}>AI is analyzing the label...</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {!isAnalyzing && analysis && <AnalysisResult analysis={analysis} />}

        {!isAnalyzing && !analysis && (
          <div style={{ textAlign: "center", padding: "40px 0", color: "#8b949e" }}>
            <p style={{ marginBottom: 20, fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>Popular Searches</p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
              {["Aspirin", "Coca-Cola", "SPF50 Sunscreen", "Paracetamol", "Vitamin C"].map(term => (
                <button key={term} onClick={() => { setQuery(term); analyze(term); }}
                  style={{ padding: "10px 20px", borderRadius: 999, background: "#161b22", border: "1px solid rgba(255,255,255,0.1)", color: "#e6edf3", cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      <CameraScanner open={scannerOpen} onOpenChange={setScannerOpen} onScan={handleScan} />
    </div>
  );
}
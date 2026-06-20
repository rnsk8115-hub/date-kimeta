"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { DiagnosisResult, situationLabels } from "@/lib/types";
import { getDiagnoses } from "@/lib/storage";

const situationEng: Record<string, string> = {
  cafe: "CAFÉ", movie: "MOVIE", outdoor: "WALK",
  dinner: "DINNER", amusement: "FUN", museum: "ART",
};

export default function HistoryPage() {
  const [diagnoses, setDiagnoses] = useState<DiagnosisResult[]>([]);

  useEffect(() => {
    setDiagnoses(getDiagnoses());
  }, []);

  return (
    <main className="min-h-screen" style={{ background: "transparent" }}>
      <header
        style={{
          background: "#1A1014",
          padding: "16px",
          borderBottom: "2px solid #1A1014",
        }}
      >
        <p className="label-eng" style={{ color: "#FF2D7B", textAlign: "center", marginBottom: 4 }}>
          outfit history
        </p>
        <h1
          style={{
            color: "white",
            fontFamily: "var(--font-mplus), sans-serif",
            fontWeight: 800,
            fontSize: 22,
            textAlign: "center",
            letterSpacing: "0.05em",
          }}
        >
          LOG
        </h1>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-3">
        {diagnoses.length === 0 ? (
          <div className="card-flat p-10 text-center mt-4" style={{ borderStyle: "dashed" }}>
            <p style={{ fontSize: 36, marginBottom: 12, color: "#FF2D7B" }}>◎</p>
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 700,
                color: "#1A1014",
                marginBottom: 8,
              }}
            >
              まだ診断がありません
            </p>
            <p style={{ color: "#7A6870", fontSize: 13, marginBottom: 20 }}>
              さっそく最初の診断をしてみよう
            </p>
            <Link href="/scan">
              <button
                className="btn-pink px-6 py-3 rounded font-bold"
                style={{ fontFamily: "var(--font-mplus), sans-serif" }}
              >
                診断をはじめる →
              </button>
            </Link>
          </div>
        ) : (
          diagnoses.map((d, idx) => (
            <Link key={d.id} href={`/history/${d.id}`}>
              <div
                className="card-flat p-4 flex items-center gap-4 cursor-pointer"
                style={{ transition: "all 0.1s" }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = "3px 3px 0 #FF2D7B";
                  e.currentTarget.style.transform = "translate(-1px,-1px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = "";
                  e.currentTarget.style.transform = "";
                }}
              >
                {/* 番号 */}
                <div
                  style={{
                    flexShrink: 0,
                    width: 36,
                    height: 36,
                    border: "2px solid #1A1014",
                    borderRadius: 4,
                    background: idx === 0 ? "#FF2D7B" : "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mplus), sans-serif",
                    fontWeight: 800,
                    fontSize: 13,
                    color: idx === 0 ? "white" : "#1A1014",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </div>

                {/* スコア */}
                <div
                  style={{
                    flexShrink: 0,
                    textAlign: "center",
                    borderRight: "2px solid #1A1014",
                    paddingRight: 12,
                    minWidth: 56,
                  }}
                >
                  <p className="label-eng" style={{ fontSize: 9, marginBottom: 2 }}>
                    {situationEng[d.situation] ?? "DATE"}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-mplus), sans-serif",
                      fontWeight: 800,
                      fontSize: 28,
                      color: "#1A1014",
                      lineHeight: 1,
                    }}
                  >
                    {d.score}
                  </p>
                  <p style={{ color: "#FF2D7B", fontSize: 10, fontWeight: 700 }}>点</p>
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: "#7A6870", fontSize: 11 }}>
                    {new Date(d.date).toLocaleDateString("ja-JP")}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-mplus), sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      color: "#1A1014",
                    }}
                  >
                    {situationLabels[d.situation]}デート
                  </p>
                </div>
                <span style={{ color: "#FF2D7B", fontWeight: 700, flexShrink: 0 }}>→</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </main>
  );
}

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { DiagnosisResult, situationLabels } from "@/lib/types";
import { getDiagnoses } from "@/lib/storage";

const situationEng: Record<string, string> = {
  cafe: "CAFÉ", movie: "MOVIE", outdoor: "WALK",
  dinner: "DINNER", amusement: "FUN", museum: "ART",
};

export default function HomePage() {
  const [recentDiagnoses, setRecentDiagnoses] = useState<DiagnosisResult[]>([]);

  useEffect(() => {
    setRecentDiagnoses(getDiagnoses().slice(0, 3));
  }, []);

  return (
    <main className="min-h-screen" style={{ background: "transparent" }}>
      {/* ヘッダー */}
      <header
        style={{
          background: "#1A1014",
          borderBottom: "3px solid #FF2D7B",
          padding: "20px 16px 16px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* 幾何学デコ */}
        <span style={{ position: "absolute", top: -12, right: 8, width: 80, height: 80, background: "#FF2D7B", borderRadius: 4, opacity: 0.95, transform: "rotate(18deg)" }} />
        <span style={{ position: "absolute", top: 10, right: 100, width: 28, height: 28, background: "#FFE600", borderRadius: "50%" }} />
        <span style={{ position: "absolute", top: 4, right: 80, width: 18, height: 18, background: "#3B4EFF", borderRadius: 2, transform: "rotate(-12deg)", opacity: 0.9 }} />
        <span style={{ position: "absolute", bottom: -6, right: 32, width: 40, height: 40, background: "#FFE600", borderRadius: 2, transform: "rotate(8deg)", opacity: 0.7 }} />
        <span style={{ position: "absolute", bottom: 8, left: "40%", width: 12, height: 12, background: "#FF2D7B", borderRadius: "50%" }} />
        <p
          className="label-eng mb-1"
          style={{ color: "#FF2D7B" }}
        >
          outfit check app
        </p>
        <h1
          style={{
            color: "white",
            fontFamily: "var(--font-mplus), sans-serif",
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: "0.04em",
            lineHeight: 1.1,
          }}
        >
          デートきめた
        </h1>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 4, fontFamily: "var(--font-mplus), sans-serif" }}>
          デート前のコーデをAIが診断
        </p>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* メインCTA */}
        <div
          className="card-fill-yellow p-6 space-y-4"
          style={{ position: "relative", overflow: "hidden" }}
        >
          {/* 幾何学デコ */}
          <span style={{ position: "absolute", top: -12, right: -12, width: 80, height: 80, background: "#FF2D7B", borderRadius: 4, transform: "rotate(20deg)", opacity: 0.2, zIndex: 0 }} />
          <span style={{ position: "absolute", bottom: -8, left: -8, width: 60, height: 60, background: "#3B4EFF", borderRadius: "50%", opacity: 0.12, zIndex: 0 }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <p className="label-eng mb-2">today</p>
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#1A1014",
                lineHeight: 1.3,
              }}
            >
              今日のコーデ、<br />AIに診てもらおう
            </p>
          </div>
          <div className="space-y-3" style={{ position: "relative", zIndex: 1 }}>
            <Link href="/scan">
              <button
                className="btn-pink w-full py-4 rounded font-bold text-base"
                style={{ fontFamily: "var(--font-mplus), sans-serif", fontSize: 16 }}
              >
                ◎ 診断をはじめる
              </button>
            </Link>
            <Link href="/partner">
              <button
                className="btn-outline w-full py-3 rounded font-bold text-sm"
                style={{ fontFamily: "var(--font-mplus), sans-serif" }}
              >
                ♡ 彼に合わせたコーデ提案
              </button>
            </Link>
          </div>
        </div>

        {/* カラーストライプ仕切り */}
        <div style={{ display: "flex", height: 6, borderRadius: 2, overflow: "hidden", border: "1.5px solid #1A1014" }}>
          <div style={{ flex: 1, background: "#FF2D7B" }} />
          <div style={{ flex: 1, background: "#FFE600" }} />
          <div style={{ flex: 1, background: "#3B4EFF" }} />
        </div>

        {/* 最近の診断 */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span
              className="label-eng"
              style={{ whiteSpace: "nowrap" }}
            >
              recent log
            </span>
            <div style={{ flex: 1, height: 2, background: "#1A1014" }} />
          </div>

          {recentDiagnoses.length === 0 ? (
            <div
              className="card-flat p-8 text-center"
              style={{ borderStyle: "dashed" }}
            >
              <p style={{ fontSize: 28, marginBottom: 8 }}>◎</p>
              <p
                style={{
                  fontFamily: "var(--font-mplus), sans-serif",
                  fontWeight: 700,
                  color: "#1A1014",
                  fontSize: 14,
                }}
              >
                まだ診断がありません
              </p>
              <p style={{ color: "#7A6870", fontSize: 12, marginTop: 4 }}>
                さっそく最初の診断をしてみよう
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentDiagnoses.map((d) => (
                <Link key={d.id} href={`/history/${d.id}`}>
                  <div
                    className="card-flat p-4 flex items-center gap-4 cursor-pointer"
                    style={{ transition: "box-shadow 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = "3px 3px 0 #FF2D7B")}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = "")}
                  >
                    <div
                      style={{
                        flexShrink: 0,
                        width: 52,
                        textAlign: "center",
                        borderRight: "2px solid #1A1014",
                        paddingRight: 12,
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
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {situationLabels[d.situation]}デート
                      </p>
                    </div>
                    <span style={{ color: "#FF2D7B", fontWeight: 700 }}>→</span>
                  </div>
                </Link>
              ))}
              {recentDiagnoses.length > 0 && (
                <Link href="/history">
                  <p
                    className="text-center py-2 font-bold text-sm"
                    style={{ color: "#FF2D7B", fontFamily: "var(--font-mplus), sans-serif", letterSpacing: "0.05em" }}
                  >
                    ALL LOG →
                  </p>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

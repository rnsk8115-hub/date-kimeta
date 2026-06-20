"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { DiagnosisResult, situationLabels } from "@/lib/types";
import { getDiagnosisById, deleteDiagnosis } from "@/lib/storage";

export default function ResultPage() {
  const params = useParams();
  const router = useRouter();
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const id = typeof params.id === "string" ? params.id : params.id?.[0];
    if (id) setDiagnosis(getDiagnosisById(id));
  }, [params.id]);

  if (!diagnosis) {
    return (
      <main className="min-h-screen flex items-center justify-center" style={{ background: "transparent" }}>
        <p style={{ color: "#7A6870", fontFamily: "var(--font-mplus), sans-serif" }}>
          読み込み中...
        </p>
      </main>
    );
  }

  const handleDelete = () => {
    deleteDiagnosis(diagnosis.id);
    router.push("/history");
  };

  return (
    <main className="min-h-screen" style={{ background: "transparent" }}>
      <header
        style={{
          background: "#1A1014",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <button
          onClick={() => router.back()}
          style={{ color: "#FF2D7B", fontFamily: "var(--font-mplus), sans-serif", fontWeight: 700, fontSize: 18 }}
        >
          ←
        </button>
        <div>
          <p className="label-eng" style={{ color: "#FF2D7B" }}>result</p>
          <h1
            style={{
              color: "white",
              fontFamily: "var(--font-mplus), sans-serif",
              fontWeight: 800,
              fontSize: 16,
              letterSpacing: "0.05em",
            }}
          >
            {situationLabels[diagnosis.situation]}デート
          </h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* 日付 */}
        <p style={{ color: "#7A6870", fontSize: 12, fontFamily: "var(--font-mplus), sans-serif" }}>
          {new Date(diagnosis.date).toLocaleDateString("ja-JP", {
            year: "numeric", month: "long", day: "numeric",
          })}
        </p>

        {/* 写真 + スコア */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12 }}>
          {/* 写真 */}
          <div
            style={{
              border: "2px solid #1A1014",
              borderRadius: 6,
              overflow: "hidden",
              boxShadow: "4px 4px 0 #FF2D7B",
            }}
          >
            <img
              src={diagnosis.photoBase64}
              alt="診断した写真"
              style={{ width: "100%", objectFit: "cover", maxHeight: 280, display: "block" }}
            />
          </div>

          {/* スコア縦並び */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: "2.5px solid #1A1014",
              borderRadius: 6,
              background: "#FFE600",
              padding: "12px 16px",
              boxShadow: "7px 7px 0 #FF2D7B",
              minWidth: 80,
            }}
          >
            <p className="label-eng" style={{ color: "#1A1014", marginBottom: 4 }}>score</p>
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 800,
                fontSize: 52,
                color: "#1A1014",
                lineHeight: 1,
              }}
            >
              {diagnosis.score}
            </p>
            <p style={{ color: "#FF2D7B", fontWeight: 800, fontSize: 14 }}>点</p>
          </div>
        </div>

        {/* 総評 */}
        <div
          style={{
            background: "#1A1014",
            border: "2px solid #1A1014",
            borderRadius: 6,
            padding: "12px 16px",
          }}
        >
          <p
            style={{
              color: "white",
              fontFamily: "var(--font-mplus), sans-serif",
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            「{diagnosis.overallComment}」
          </p>
        </div>

        {/* パーソナルカラー */}
        <div className="card-neo-blue p-4 space-y-3">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <p className="label-eng">personal color</p>
            <div
              style={{
                background: diagnosis.personalColor.outfitMatch ? "#3B4EFF" : "#7A6870",
                color: "white",
                fontSize: 10,
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: 3,
                border: "1.5px solid #1A1014",
                fontFamily: "var(--font-mplus), sans-serif",
                letterSpacing: "0.05em",
              }}
            >
              {diagnosis.personalColor.outfitMatch ? "MATCH" : "CHECK"}
            </div>
          </div>
          <p
            style={{
              fontFamily: "var(--font-mplus), sans-serif",
              fontWeight: 800,
              fontSize: 20,
              color: "#1A1014",
            }}
          >
            {diagnosis.personalColor.type}
          </p>
          <p style={{ color: "#1A1014", fontSize: 13, lineHeight: 1.6 }}>
            {diagnosis.personalColor.advice}
          </p>
        </div>

        {/* カラーアドバイス */}
        <div className="card-neo-yellow p-4 space-y-2">
          <p className="label-eng">color advice</p>
          <p style={{ color: "#1A1014", fontSize: 14, lineHeight: 1.7 }}>
            {diagnosis.colorAdvice}
          </p>
        </div>

        {/* 改善提案 */}
        {diagnosis.improvements.length > 0 && (
          <div className="space-y-3">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="label-eng">improve</span>
              <div style={{ flex: 1, height: 2, background: "#1A1014" }} />
            </div>
            {diagnosis.improvements.map((imp, i) => (
              <div key={i} className="card-flat p-4 space-y-2">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      background: "#FF2D7B",
                      color: "white",
                      fontSize: 9,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 3,
                      border: "1.5px solid #1A1014",
                      fontFamily: "var(--font-mplus), sans-serif",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    style={{
                      fontFamily: "var(--font-mplus), sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      color: "#1A1014",
                    }}
                  >
                    {imp.part}
                  </p>
                </div>
                <p style={{ color: "#7A6870", fontSize: 13, paddingLeft: 4, lineHeight: 1.5 }}>
                  ▷ {imp.current}
                </p>
                <div
                  style={{
                    borderLeft: "3px solid #FF2D7B",
                    paddingLeft: 10,
                  }}
                >
                  <p style={{ color: "#1A1014", fontSize: 13, lineHeight: 1.6 }}>
                    {imp.suggestion}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {diagnosis.improvements.length === 0 && (
          <div
            className="card-neo p-6 text-center"
          >
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 800,
                fontSize: 18,
                color: "#1A1014",
                marginBottom: 6,
              }}
            >
              PERFECT!
            </p>
            <p style={{ color: "#7A6870", fontSize: 13 }}>
              このまま自信を持ってデートへ GO!
            </p>
          </div>
        )}

        {/* 削除ボタン */}
        {showDeleteConfirm ? (
          <div className="card-flat p-4 text-center space-y-3">
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 700,
                color: "#1A1014",
              }}
            >
              本当に削除しますか？
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn-outline flex-1 py-2 rounded font-bold text-sm"
                style={{ fontFamily: "var(--font-mplus), sans-serif" }}
              >
                キャンセル
              </button>
              <button
                onClick={handleDelete}
                className="btn-pink flex-1 py-2 rounded font-bold text-sm"
                style={{ fontFamily: "var(--font-mplus), sans-serif" }}
              >
                削除する
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 4,
              border: "1px dashed #7A6870",
              color: "#7A6870",
              fontSize: 13,
              fontFamily: "var(--font-mplus), sans-serif",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            この診断を削除
          </button>
        )}
      </div>
    </main>
  );
}

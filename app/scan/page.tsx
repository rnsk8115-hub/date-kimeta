"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Situation, situationIcons, situationLabels } from "@/lib/types";
import { saveDiagnosis } from "@/lib/storage";

type Step = "upload" | "situation" | "loading" | "error";

const situations = (Object.keys(situationLabels) as Situation[]);

const sitCardClass: Record<string, string> = {
  cafe: "card-neo", movie: "card-neo-blue",
  outdoor: "card-neo-yellow", dinner: "card-neo",
  amusement: "card-neo-yellow", museum: "card-neo-blue",
};

const loadingMessages = [
  "パーソナルカラーをチェック中",
  "コーデの相性を診断中",
  "改善ポイントを分析中",
  "もうすぐ完成",
];

function compressImage(dataUrl: string, maxSize = 1024, quality = 0.75): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxSize || h > maxSize) {
        if (w > h) { h = Math.round((h * maxSize) / w); w = maxSize; }
        else { w = Math.round((w * maxSize) / h); h = maxSize; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.src = dataUrl;
  });
}

export default function ScanPage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>("upload");
  const [photo, setPhoto] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(loadingMessages[0]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const original = ev.target?.result as string;
      const compressed = await compressImage(original);
      setPhoto(compressed);
    };
    reader.readAsDataURL(file);
  };

  const handleSituationSelect = async (situation: Situation) => {
    setStep("loading");
    let msgIdx = 0;
    const interval = setInterval(() => {
      msgIdx = (msgIdx + 1) % loadingMessages.length;
      setLoadingMsg(loadingMessages[msgIdx]);
    }, 1800);

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoBase64: photo, situation }),
      });
      if (!res.ok) throw new Error("API error");
      const result = await res.json();
      clearInterval(interval);
      saveDiagnosis(result);
      router.push(`/history/${result.id}`);
    } catch {
      clearInterval(interval);
      setStep("error");
    }
  };

  if (step === "upload") {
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
            onClick={() => router.push("/")}
            style={{
              color: "#FF2D7B",
              fontFamily: "var(--font-mplus), sans-serif",
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            ←
          </button>
          <h1
            style={{
              color: "white",
              fontFamily: "var(--font-mplus), sans-serif",
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "0.05em",
            }}
          >
            OUTFIT CHECK
          </h1>
        </header>

        <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
          <div>
            <p className="label-eng mb-2">step 01</p>
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 800,
                fontSize: 22,
                color: "#1A1014",
              }}
            >
              全身写真を選ぼう
            </p>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <button
            onClick={() => fileRef.current?.click()}
            style={{
              width: "100%",
              minHeight: 280,
              border: photo ? "2px solid #1A1014" : "2px dashed #1A1014",
              borderRadius: 6,
              background: photo ? "transparent" : "#FFF8FC",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              cursor: "pointer",
              boxShadow: photo ? "4px 4px 0 #FF2D7B" : "none",
              transition: "all 0.15s",
            }}
          >
            {photo ? (
              <img
                src={photo}
                alt="選択した写真"
                style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 280 }}
              />
            ) : (
              <>
                <span
                  style={{
                    fontSize: 40,
                    color: "#FF2D7B",
                    fontWeight: 700,
                    fontFamily: "var(--font-mplus), sans-serif",
                  }}
                >
                  ◎
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mplus), sans-serif",
                    fontWeight: 700,
                    color: "#1A1014",
                    fontSize: 14,
                  }}
                >
                  タップして写真を選ぶ
                </span>
                <span className="label-eng">tap to upload</span>
              </>
            )}
          </button>

          <div
            style={{
              borderLeft: "3px solid #FFE600",
              paddingLeft: 12,
              background: "#FFFDE6",
              borderRadius: "0 4px 4px 0",
              padding: "10px 12px",
            }}
          >
            <p style={{ color: "#1A1014", fontSize: 12, fontFamily: "var(--font-mplus), sans-serif" }}>
              顔・全身が入ると正確に診断できます
            </p>
          </div>

          <button
            onClick={() => setStep("situation")}
            disabled={!photo}
            className="btn-pink w-full py-4 rounded font-bold text-base"
            style={{ fontFamily: "var(--font-mplus), sans-serif", fontSize: 16 }}
          >
            次へ →
          </button>
        </div>
      </main>
    );
  }

  if (step === "situation") {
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
            onClick={() => setStep("upload")}
            style={{ color: "#FF2D7B", fontFamily: "var(--font-mplus), sans-serif", fontWeight: 700, fontSize: 18 }}
          >
            ←
          </button>
          <h1
            style={{
              color: "white",
              fontFamily: "var(--font-mplus), sans-serif",
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "0.05em",
            }}
          >
            SITUATION
          </h1>
        </header>

        <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
          <div>
            <p className="label-eng mb-2">step 02</p>
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 800,
                fontSize: 22,
                color: "#1A1014",
              }}
            >
              どんなデートですか？
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {situations.map((sit) => (
              <button
                key={sit}
                onClick={() => handleSituationSelect(sit)}
                className={`${sitCardClass[sit] ?? "card-flat"} py-6 flex flex-col items-center gap-2`}
                style={{
                  fontFamily: "var(--font-mplus), sans-serif",
                  transition: "all 0.1s",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: 36 }}>{situationIcons[sit]}</span>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: "#1A1014",
                  }}
                >
                  {situationLabels[sit]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (step === "error") {
    return (
      <main className="min-h-screen flex items-center justify-center" style={{ background: "white" }}>
        <div className="text-center px-4 space-y-5 max-w-xs">
          <div
            style={{
              width: 64,
              height: 64,
              border: "2px solid #1A1014",
              borderRadius: 6,
              background: "#FF2D7B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              fontSize: 28,
              color: "white",
              fontWeight: 700,
            }}
          >
            !
          </div>
          <p
            style={{
              fontFamily: "var(--font-mplus), sans-serif",
              fontWeight: 800,
              fontSize: 20,
              color: "#1A1014",
            }}
          >
            エラーが発生しました
          </p>
          <p style={{ color: "#7A6870", fontSize: 13 }}>
            もう一度試してみてください
          </p>
          <button
            onClick={() => setStep("upload")}
            className="btn-pink px-8 py-3 rounded font-bold"
            style={{ fontFamily: "var(--font-mplus), sans-serif" }}
          >
            もう一度試す
          </button>
        </div>
      </main>
    );
  }

  // Loading
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: "#1A1014", position: "relative", overflow: "hidden" }}
    >
      {/* 幾何学デコ */}
      <span
        style={{
          position: "absolute", top: "15%", left: "8%",
          width: 40, height: 40, background: "#FF2D7B",
          borderRadius: 2, transform: "rotate(20deg)", opacity: 0.6,
        }}
      />
      <span
        style={{
          position: "absolute", top: "25%", right: "10%",
          width: 24, height: 24, background: "#FFE600",
          borderRadius: "50%", opacity: 0.7,
        }}
      />
      <span
        style={{
          position: "absolute", bottom: "20%", left: "12%",
          width: 32, height: 32, background: "#3B4EFF",
          borderRadius: 2, transform: "rotate(-10deg)", opacity: 0.5,
        }}
      />
      <span
        style={{
          position: "absolute", bottom: "15%", right: "8%",
          width: 20, height: 20, background: "#FF2D7B",
          borderRadius: "50%", opacity: 0.6,
        }}
      />

      <div className="text-center space-y-8 px-4" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            width: 80,
            height: 80,
            border: "2px solid #FF2D7B",
            borderRadius: 6,
            background: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto",
            boxShadow: "4px 4px 0 #FF2D7B",
          }}
          className="float"
        >
          <span style={{ fontSize: 36 }}>◎</span>
        </div>

        <div className="space-y-3">
          <p
            style={{
              fontFamily: "var(--font-mplus), sans-serif",
              fontWeight: 800,
              fontSize: 24,
              color: "white",
              letterSpacing: "0.05em",
            }}
          >
            ANALYZING...
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 13,
              fontFamily: "var(--font-mplus), sans-serif",
            }}
          >
            {loadingMsg}
          </p>
        </div>

        {/* ドットローダー */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#FF2D7B",
                display: "inline-block",
                animation: `float 1.2s ease-in-out infinite ${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

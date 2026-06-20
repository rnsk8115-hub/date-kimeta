"use client";
import { useEffect, useState } from "react";
import { PartnerProfile, PartnerSuggestion } from "@/lib/types";
import { getPartner, savePartner, deletePartner } from "@/lib/storage";

const hobbiesList = [
  "スポーツ", "音楽", "アウトドア", "グルメ", "ゲーム", "アート",
  "映画・ドラマ", "旅行", "読書", "ファッション",
];
const ageGroups = ["20代前半", "20代後半", "30代前半", "30代後半", "40代〜"];
const heights = ["高め（175cm〜）", "普通（160〜174cm）", "低め（〜159cm）"];
const builds = ["がっちり・筋肉質", "普通", "細め・スリム"];
const occupations = ["オフィス系（会社員・公務員）", "クリエイティブ系", "体を使う仕事", "フリーランス", "その他"];

const defaultProfile: PartnerProfile = {
  nickname: "", ageGroup: "", height: "", build: "", hairStyle: "", occupation: "", hobbies: [],
};

const darkHeader = {
  background: "#1A1014",
  padding: "16px",
};

export default function PartnerPage() {
  const [partner, setPartner] = useState<PartnerProfile | null>(null);
  const [form, setForm] = useState<PartnerProfile>(defaultProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [suggestion, setSuggestion] = useState<PartnerSuggestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = getPartner();
    if (saved) { setPartner(saved); setForm(saved); }
    else { setIsEditing(true); }
  }, []);

  const handleHobbyToggle = (hobby: string) => {
    setForm((prev) => ({
      ...prev,
      hobbies: prev.hobbies.includes(hobby)
        ? prev.hobbies.filter((h) => h !== hobby)
        : [...prev.hobbies, hobby],
    }));
  };

  const handleSave = async () => {
    if (!form.nickname.trim()) { setError("ニックネームを入力してください"); return; }
    savePartner(form);
    setPartner(form);
    setIsEditing(false);
    setError(null);
    await fetchSuggestion(form);
  };

  const fetchSuggestion = async (profile: PartnerProfile) => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const res = await fetch("/api/partner-suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (!res.ok) throw new Error("API error");
      setSuggestion(await res.json());
    } catch {
      setError("提案の取得に失敗しました。もう一度試してください。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = () => {
    deletePartner();
    setPartner(null);
    setForm(defaultProfile);
    setSuggestion(null);
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <main className="min-h-screen" style={{ background: "transparent" }}>
        <header style={darkHeader}>
          <p className="label-eng" style={{ color: "#FF2D7B", textAlign: "center", marginBottom: 4 }}>
            partner profile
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
            相手を登録
          </h1>
        </header>

        <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
          {error && (
            <div
              style={{
                border: "2px solid #FF2D7B",
                borderRadius: 4,
                background: "#FFF0F4",
                padding: "10px 14px",
                color: "#FF2D7B",
                fontSize: 13,
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 700,
              }}
            >
              {error}
            </div>
          )}

          <FormSection label="NICKNAME" sub="ニックネーム">
            <input
              type="text"
              value={form.nickname}
              onChange={(e) => setForm({ ...form, nickname: e.target.value })}
              placeholder="例：田中さん"
              style={{
                width: "100%",
                padding: "12px 14px",
                border: "2px solid #1A1014",
                borderRadius: 4,
                fontFamily: "var(--font-mplus), sans-serif",
                fontSize: 14,
                color: "#1A1014",
                background: "white",
                outline: "none",
              }}
            />
          </FormSection>

          <FormSection label="AGE" sub="年齢">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {ageGroups.map((age) => (
                <Chip key={age} label={age} selected={form.ageGroup === age}
                  onClick={() => setForm({ ...form, ageGroup: age })} />
              ))}
            </div>
          </FormSection>

          <FormSection label="HEIGHT" sub="身長">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {heights.map((h) => (
                <Chip key={h} label={h} selected={form.height === h}
                  onClick={() => setForm({ ...form, height: h })} />
              ))}
            </div>
          </FormSection>

          <FormSection label="BUILD" sub="体型">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {builds.map((b) => (
                <Chip key={b} label={b} selected={form.build === b}
                  onClick={() => setForm({ ...form, build: b })} />
              ))}
            </div>
          </FormSection>

          <FormSection label="HAIR" sub="髪型・髪色">
            <input
              type="text"
              value={form.hairStyle}
              onChange={(e) => setForm({ ...form, hairStyle: e.target.value })}
              placeholder="例：短め・黒髪、パーマ・茶髪"
              style={{
                width: "100%",
                padding: "12px 14px",
                border: "2px solid #1A1014",
                borderRadius: 4,
                fontFamily: "var(--font-mplus), sans-serif",
                fontSize: 14,
                color: "#1A1014",
                background: "white",
                outline: "none",
              }}
            />
          </FormSection>

          <FormSection label="JOB" sub="職業系統">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {occupations.map((occ) => (
                <Chip key={occ} label={occ} selected={form.occupation === occ}
                  onClick={() => setForm({ ...form, occupation: occ })} />
              ))}
            </div>
          </FormSection>

          <FormSection label="HOBBY" sub="趣味（複数OK）">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {hobbiesList.map((hobby) => (
                <Chip key={hobby} label={hobby} selected={form.hobbies.includes(hobby)}
                  onClick={() => handleHobbyToggle(hobby)} />
              ))}
            </div>
          </FormSection>

          <button
            onClick={handleSave}
            className="btn-pink w-full py-4 rounded font-bold text-base"
            style={{ fontFamily: "var(--font-mplus), sans-serif", fontSize: 16 }}
          >
            登録して提案を見る →
          </button>

          {partner && (
            <button
              onClick={() => setIsEditing(false)}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px dashed #7A6870",
                borderRadius: 4,
                color: "#7A6870",
                fontSize: 13,
                fontFamily: "var(--font-mplus), sans-serif",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              キャンセル
            </button>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen" style={{ background: "transparent" }}>
      <header style={darkHeader}>
        <p className="label-eng" style={{ color: "#FF2D7B", textAlign: "center", marginBottom: 4 }}>
          partner suggest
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
          {partner?.nickname}向け提案
        </h1>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* プロフィールサマリー */}
        <div
          className="card-flat p-4"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 800,
                fontSize: 18,
                color: "#1A1014",
              }}
            >
              {partner?.nickname}
            </p>
            <p style={{ color: "#7A6870", fontSize: 12, marginTop: 2 }}>
              {partner?.ageGroup} ｜ {partner?.occupation?.split("（")[0]}
            </p>
            {partner?.hobbies?.length ? (
              <p style={{ color: "#7A6870", fontSize: 11, marginTop: 2 }}>
                {partner.hobbies.join("・")}
              </p>
            ) : null}
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="btn-outline px-3 py-1 rounded text-sm font-bold"
            style={{ fontFamily: "var(--font-mplus), sans-serif" }}
          >
            編集
          </button>
        </div>

        {isLoading ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div
              style={{
                width: 56,
                height: 56,
                border: "2px solid #1A1014",
                borderRadius: 6,
                background: "#FF2D7B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: 24,
                color: "white",
                fontWeight: 700,
              }}
              className="float"
            >
              ♡
            </div>
            <p
              style={{
                fontFamily: "var(--font-mplus), sans-serif",
                fontWeight: 700,
                color: "#1A1014",
              }}
            >
              提案を考え中...
            </p>
          </div>
        ) : suggestion ? (
          <>
            {/* スタイル提案 */}
            <div className="card-neo p-5 space-y-2">
              <p className="label-eng">recommended style</p>
              <p
                style={{
                  fontFamily: "var(--font-mplus), sans-serif",
                  fontWeight: 800,
                  fontSize: 24,
                  color: "#1A1014",
                }}
              >
                {suggestion.style}
              </p>
              <p style={{ color: "#7A6870", fontSize: 13, lineHeight: 1.6 }}>
                {suggestion.reason}
              </p>
            </div>

            {/* アイテム提案 */}
            <div className="card-flat p-5 space-y-4">
              <p className="label-eng">items</p>
              <SuggestRow label="TOPS" value={suggestion.suggestions.tops} />
              <SuggestRow label="BOTTOMS" value={suggestion.suggestions.bottoms} />
              <SuggestRow label="SHOES" value={suggestion.suggestions.shoes} />
              <SuggestRow label="BAG" value={suggestion.suggestions.bag} />
              <SuggestRow label="ACCESSORY" value={suggestion.suggestions.accessories} />

              <div>
                <p className="label-eng" style={{ marginBottom: 8 }}>colors</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {suggestion.suggestions.colors.map((c) => (
                    <span
                      key={c}
                      style={{
                        border: "2px solid #1A1014",
                        borderRadius: 4,
                        padding: "4px 12px",
                        fontSize: 12,
                        fontFamily: "var(--font-mplus), sans-serif",
                        fontWeight: 700,
                        color: "#1A1014",
                        background: "white",
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* アドバイス */}
            <div
              style={{
                borderLeft: "4px solid #FFE600",
                paddingLeft: 14,
                background: "#FFFDE6",
                borderRadius: "0 4px 4px 0",
                padding: "12px 14px 12px 18px",
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
              }}
            >
              <p className="label-eng" style={{ marginBottom: 6 }}>tips</p>
              <p style={{ color: "#1A1014", fontSize: 13, lineHeight: 1.7 }}>
                {suggestion.tips}
              </p>
            </div>

            <button
              onClick={() => fetchSuggestion(partner!)}
              className="btn-outline w-full py-3 rounded font-bold text-sm"
              style={{ fontFamily: "var(--font-mplus), sans-serif" }}
            >
              もう一度提案してもらう
            </button>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "32px 0" }}>
            <button
              onClick={() => fetchSuggestion(partner!)}
              className="btn-pink px-8 py-4 rounded font-bold text-base"
              style={{ fontFamily: "var(--font-mplus), sans-serif", fontSize: 16 }}
            >
              ♡ 提案を見る
            </button>
          </div>
        )}

        <button
          onClick={handleDelete}
          style={{
            width: "100%",
            padding: "12px",
            border: "1px dashed #7A6870",
            borderRadius: 4,
            color: "#7A6870",
            fontSize: 13,
            fontFamily: "var(--font-mplus), sans-serif",
            background: "transparent",
            cursor: "pointer",
          }}
        >
          相手情報を削除
        </button>
      </div>
    </main>
  );
}

function FormSection({ label, sub, children }: { label: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="card-flat p-4 space-y-3">
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span
          style={{
            fontSize: 9,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#FF2D7B",
            fontFamily: "var(--font-mplus), sans-serif",
            fontWeight: 700,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mplus), sans-serif",
            fontWeight: 700,
            fontSize: 14,
            color: "#1A1014",
          }}
        >
          {sub}
        </span>
      </div>
      {children}
    </div>
  );
}

function Chip({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 14px",
        borderRadius: 4,
        border: "2px solid #1A1014",
        background: selected ? "#1A1014" : "white",
        color: selected ? "white" : "#1A1014",
        fontSize: 13,
        fontFamily: "var(--font-mplus), sans-serif",
        fontWeight: 700,
        cursor: "pointer",
        transition: "all 0.1s",
        boxShadow: selected ? "2px 2px 0 #FF2D7B" : "none",
      }}
    >
      {label}
    </button>
  );
}

function SuggestRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <span
        style={{
          flexShrink: 0,
          fontSize: 9,
          letterSpacing: "0.15em",
          color: "#FF2D7B",
          fontFamily: "var(--font-mplus), sans-serif",
          fontWeight: 700,
          paddingTop: 2,
          minWidth: 64,
        }}
      >
        {label}
      </span>
      <p style={{ color: "#1A1014", fontSize: 13, lineHeight: 1.6 }}>{value}</p>
    </div>
  );
}

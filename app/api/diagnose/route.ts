import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { DiagnosisResult, Situation, situationLabels } from "@/lib/types";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const { photoBase64, situation } = (await req.json()) as {
      photoBase64: string;
      situation: Situation;
    };

    const situationLabel = situationLabels[situation];

    const prompt = `あなたはプロのファッションスタイリストです。
全身写真を見て、${situationLabel}デートのコーデを診断してください。

【診断の手順】
1. 肌・髪・目の色からパーソナルカラーを推測する
2. コーデの色使いがそのパーソナルカラーに合っているか評価する
3. 全体の色使いについてアドバイスする（足りない色、多すぎる色など）
4. 全体の服の組み合わせを見て、本当に気になる改善ポイントだけを1〜3点に絞って提案する

【改善提案のルール】
- 良い部分を改善提案に含めない
- 「どこが」「なぜ問題か」「どう変えるか」を具体的に書く
- 曖昧な表現は禁止：「〜系に変えると良い」「〜を意識して」
- 具体的な表現を使う：「〇〇の丈が長すぎて足元がもたつくため、ロールアップするか〇〇と合わせると整う」
- 本当に気になる点がない場合は improvementsを空配列にする

以下のJSON形式のみで返答してください（前後に説明文を付けないこと）:

{
  "score": 82,
  "personalColor": {
    "type": "ブルベ夏",
    "outfitMatch": true,
    "advice": "ブルベ夏タイプは淡いブルーやグレーが得意です。今日のグレーベースのコーデはパーソナルカラーとよく合っており、肌がきれいに見えます"
  },
  "colorAdvice": "全体がグレーと白でまとまっており統一感があります。このままでも十分ですが、バッグや靴にくすみピンクを加えると女性らしさが増します",
  "improvements": [
    {
      "part": "ボトムスの丈",
      "current": "ワイドパンツの丈が長すぎて足元がもたついて見えます",
      "suggestion": "裾を2回ロールアップするか、ヒール5cm以上の靴と合わせるとシルエットが整います"
    },
    {
      "part": "全体のシルエット",
      "current": "トップスもボトムスもゆったりしているため、メリハリが出にくい組み合わせです",
      "suggestion": "トップスをボトムスにインして、ウエストラインを見せると女性らしいシルエットになります"
    }
  ],
  "overallComment": "落ち着いた大人っぽいコーデです。シルエットを意識するとさらに素敵になります！"
}`;

    const completion = await groq.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: photoBase64 },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
      max_tokens: 1500,
      temperature: 0.3,
    });

    const responseText = completion.choices[0].message.content ?? "";
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Invalid AI response");

    const analysis = JSON.parse(jsonMatch[0]);

    const result: DiagnosisResult = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      situation,
      photoBase64,
      ...analysis,
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "診断に失敗しました" }, { status: 500 });
  }
}

import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { PartnerProfile, PartnerSuggestion } from "@/lib/types";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const profile = (await req.json()) as PartnerProfile;

    const prompt = `あなたはファッションコーディネートの専門家です。
以下のプロフィールを持つ男性が好みそうな女性のコーデを提案してください。

【相手のプロフィール】
- ニックネーム: ${profile.nickname}
- 年齢: ${profile.ageGroup}
- 身長: ${profile.height || "不明"}
- 体型: ${profile.build || "不明"}
- 髪型・髪色: ${profile.hairStyle || "不明"}
- 職業系統: ${profile.occupation || "不明"}
- 趣味・興味: ${profile.hobbies.length ? profile.hobbies.join("、") : "不明"}

以下の形式でJSONのみを返してください（前後に説明文を付けないこと）:

{
  "style": "きれいめカジュアル",
  "reason": "オフィス系のお仕事をされている方は清潔感があってきれいめなスタイルを好む傾向があります",
  "suggestions": {
    "tops": "白やベージュのシンプルなブラウス",
    "bottoms": "ハイウエストのストレートパンツまたはフレアスカート",
    "colors": ["ベージュ", "白", "くすみブルー"],
    "accessories": "シンプルな細めのゴールドアクセサリー",
    "shoes": "ベージュのパンプスやローファー",
    "bag": "小ぶりなトートやショルダーバッグ"
  },
  "tips": "アウトドア趣味のある方は窮屈すぎないシルエットが好まれます。動きやすさも意識して！"
}

注意:
- プロフィールから性格・好みを推測して提案してください
- 具体的で実用的な提案にしてください
- colors配列は3〜4色を目安に`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
      temperature: 0.5,
    });

    const responseText = completion.choices[0].message.content ?? "";
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Invalid AI response");

    const suggestion: PartnerSuggestion = JSON.parse(jsonMatch[0]);

    return NextResponse.json(suggestion);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "提案の取得に失敗しました" }, { status: 500 });
  }
}

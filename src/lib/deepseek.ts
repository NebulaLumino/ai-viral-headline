import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generateViralHeadlines(params: {
  articleTopic: string; platform: string; contentType: string; tone: string;
}): Promise<string> {
  const prompt = `You are a master copywriter specializing in viral content. Generate 20 viral headline variations for:

**Article Topic:** ${params.articleTopic}
**Target Platform:** ${params.platform}
**Content Type:** ${params.contentType}
**Tone:** ${params.tone}

Generate:
1. **20 Headline Variations** — each with a different angle (curiosity, emotion, shock, authority, humor, urgency, etc.)
2. **Viral Score Prediction** — rate each 1-10 with rationale (shareability, emotional trigger, curiosity gap)
3. **Emotional Triggers Identified** — label which triggers each headline uses (FOMO, curiosity, anger, surprise, etc.)
4. **SEO Title Alternatives** — 3 keyword-optimized titles for search
5. **Platform-Specific Adaptations** — how to adjust each headline for ${params.platform}'s audience

Format as clean markdown with ## headers, numbered lists, and emoji.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.8, max_tokens: 2500,
  });
  return response.choices[0].message.content ?? "No output generated.";
}

import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: 'Photo recognition is not configured yet. Add OPENAI_API_KEY in Vercel → Settings → Environment Variables.' }, { status: 503 });
    const { image, mimeType } = await req.json();
    if (!image || !['image/jpeg','image/png','image/webp'].includes(mimeType)) return NextResponse.json({ error: 'Upload a JPG, PNG or WEBP food photo.' }, { status: 400 });
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        input: [{ role: 'user', content: [
          { type: 'input_text', text: `You are a careful nutrition-estimation assistant for an Indian food diary. Inspect this meal photo. Identify each visible food and estimate edible portion size in grams, calories, protein grams, carbohydrates grams and fat grams. Account for likely Indian preparation (oil, ghee, sauces) but do not pretend exactness. If the food or portion is ambiguous, say so in the note and use a reasonable range midpoint. Return ONLY valid JSON with this exact shape: {"items":[{"name":"food name","portion":"approx portion e.g. 2 medium idli / 180 g","grams":180,"calories":280,"protein":8,"carbs":48,"fat":6,"confidence":"medium","note":"brief estimation caveat"}],"mealNote":"short overall note"}. Include separate components when identifiable. Do not include plate, cutlery or non-food. Use numerical values, no markdown. For mixed dishes return one item unless components can clearly be separated. This is an estimate; never claim exact nutritional measurement.` },
          { type: 'input_image', image_url: `data:${mimeType};base64,${image}`, detail: 'high' }
        ] }], max_output_tokens: 900
      })
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || 'Food recognition failed. Please try another photo.' }, { status: response.status });
    const output = (data.output || []).flatMap((o: any) => o.content || []).find((c: any) => c.type === 'output_text')?.text || '';
    const clean = output.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    const parsed = JSON.parse(clean);
    if (!Array.isArray(parsed.items)) throw new Error('Unexpected response format');
    return NextResponse.json(parsed);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Could not analyse this image.' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim();
  if (!q) return NextResponse.json({ error: 'Enter a food name.' }, { status: 400 });
  const key = process.env.USDA_API_KEY;
  if (!key) return NextResponse.json({ error: 'Online nutrient search is not configured. Add USDA_API_KEY from api.data.gov in Vercel Environment Variables.' }, { status: 503 });
  try {
    const r = await fetch(`https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${encodeURIComponent(key)}&query=${encodeURIComponent(q)}&pageSize=8`, { cache: 'no-store' });
    const data = await r.json();
    if (!r.ok) return NextResponse.json({ error: data?.message || 'Food database search failed.' }, { status: r.status });
    const foods = (data.foods || []).map((f: any) => {
      const ns = f.foodNutrients || [];
      const find = (names: string[]) => ns.find((n: any) => names.includes(String(n.nutrientName || '').toLowerCase()))?.value ?? 0;
      return { name: f.description, calories: find(['energy']), protein: find(['protein']), carbs: find(['carbohydrate, by difference']), fat: find(['total lipid (fat)']), brand: f.brandOwner || '', dataType: f.dataType || 'USDA', source: 'USDA FoodData Central', fdcId: f.fdcId };
    });
    return NextResponse.json({ foods });
  } catch { return NextResponse.json({ error: 'Could not reach USDA FoodData Central.' }, { status: 502 }); }
}

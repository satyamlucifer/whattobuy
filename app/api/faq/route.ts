import { NextRequest, NextResponse } from 'next/server';
import { getProductType } from '@/lib/products';

const FAQS: Record<string, { q: string; a: string }[]> = {
  IN: [
    { q: 'Which is the best mobile phone under ₹15,000 in India in 2026?', a: 'Top contenders include the Redmi Note 13, Realme 12, and Samsung Galaxy M34. Our free quiz asks 7 questions and recommends the exact model that fits your use case.' },
    { q: 'Best smartphone under ₹30,000 in India 2026?', a: "The ₹20,000–₹30,000 range is India's most competitive segment. Great options from OnePlus (Nord CE series), Samsung (Galaxy A series), Nothing Phone, and Xiaomi — our quiz matches you personally." },
    { q: 'Which phone has the best camera under ₹25,000?', a: 'Popular picks include Nothing Phone 2a, Samsung Galaxy A55, and OnePlus Nord CE 4. Tell us how much camera matters and we weight it correctly.' },
    { q: 'Should I buy iPhone or Android in India?', a: "iPhone keeps everything in sync if you use Apple Watch, iPad, or MacBook. Android offers more choice and is generally better value in India. Our quiz factors in your ecosystem." },
    { q: 'Which phone has the best battery life in India?', a: 'Samsung Galaxy M-series, Motorola G-series, and Xiaomi Redmi phones lead with 5000–6000 mAh. Mark battery as a priority and our AI weights it heavily.' },
    { q: 'Is OnePlus, Samsung or Xiaomi better in India?', a: "All three dominate India's market. Samsung leads in service centres. Xiaomi/Redmi offer exceptional value. OnePlus is known for clean software and fast charging." },
  ],
  default: [
    { q: 'How does WhatToBuy pick the right phone for me?', a: 'Our AI weighs your answers across 7 questions — use cases, budget, OS, size, camera importance, priorities, and brand preferences — then scores thousands of current phones.' },
    { q: 'Is this personalised or just a top-10 list?', a: 'Fully personalised. Two people with identical budgets but different priorities (battery vs. camera) get different picks every time.' },
    { q: 'How current is the phone data?', a: 'We run daily content updates via live search. Recommendations reflect currently available models with real local pricing.' },
    { q: 'Can I try different budgets without starting over?', a: 'Yes — after your results, click "Refine" to adjust any answer including budget and get fresh picks instantly.' },
    { q: 'Does it work for iPhone recommendations too?', a: 'Absolutely. Pick iOS in the quiz and we compare all current iPhone models by your priorities and budget.' },
    { q: 'Is there a cost?', a: 'WhatToBuy is completely free. No signup, no affiliate games — just the recommendation that fits you best.' },
  ],
};

export async function GET(req: NextRequest) {
  const locale = req.nextUrl.searchParams.get('locale')?.toUpperCase() || 'default';
  const product = req.nextUrl.searchParams.get('product');

  if (product) {
    try {
      const cfg = getProductType(product);
      const faqs = cfg.faqs?.[locale] ?? cfg.faqs?.default;
      if (faqs?.length) {
        return NextResponse.json({ faqs }, {
          headers: { 'Cache-Control': 'public, max-age=3600' },
        });
      }
    } catch {
      // Fall back to the legacy mobile FAQ payload below.
    }
  }

  const faqs = FAQS[locale] ?? FAQS.default;
  return NextResponse.json({ faqs }, {
    headers: { 'Cache-Control': 'public, max-age=3600' },
  });
}

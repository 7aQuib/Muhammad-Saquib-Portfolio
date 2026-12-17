import { NextResponse } from 'next/server';

export interface ApprovedReview {
  author: string;
  role: string;
  quote: string;
  image: string;
}

export async function GET() {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

  if (!projectId || !apiKey) {
    return NextResponse.json(
      { reviews: [] },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
    );
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/reviews?pageSize=25&key=${apiKey}`;
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 60 },
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return NextResponse.json(
        { reviews: [] },
        { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } }
      );
    }

    const data = await res.json();
    const docs = Array.isArray(data?.documents) ? data.documents : [];

    const reviews: ApprovedReview[] = docs
      .filter((doc: any) => doc?.fields?.status?.stringValue === 'approved')
      .map((doc: any) => {
        const fields = doc.fields || {};
        const author = fields.author?.stringValue || 'Client';
        return {
          author,
          role: fields.role?.stringValue || 'Client',
          quote: fields.quote?.stringValue || '',
          image: fields.image?.stringValue || `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(author)}&backgroundColor=e5e5e5`,
        };
      })
      .filter((r: ApprovedReview) => r.quote.length > 0);

    return NextResponse.json(
      { reviews },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } }
    );
  } catch {
    return NextResponse.json(
      { reviews: [] },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } }
    );
  }
}

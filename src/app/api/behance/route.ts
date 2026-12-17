import { NextResponse } from 'next/server';
import Parser from 'rss-parser';

function isSafeHttpsUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function GET() {
  const rssUrl = process.env.BEHANCE_RSS_URL || process.env.NEXT_PUBLIC_BEHANCE_RSS_URL;

  if (!rssUrl || !isSafeHttpsUrl(rssUrl)) {
    return NextResponse.json(
      { projects: [] },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }
    );
  }

  try {
    const parser = new Parser({ timeout: 5000 });
    const feed = await parser.parseURL(rssUrl);

    const projects = feed.items.slice(0, 12).map((item, index) => {
      const imgMatch = item.content?.match(/<img[^>]+src="([^">]+)"/);
      const candidateImg = imgMatch ? imgMatch[1] : undefined;
      const imageUrl = isSafeHttpsUrl(candidateImg)
        ? candidateImg
        : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop';
      const safeLink = isSafeHttpsUrl(item.link) ? item.link : 'https://www.behance.net/ansarisaquib3';

      return {
        id: `behance-${index}-${Date.now()}`,
        title: (item.title || 'Behance Project').slice(0, 120),
        category: 'Behance',
        image: imageUrl,
        client: 'Personal / Client',
        year: new Date(item.pubDate || Date.now()).getFullYear().toString(),
        link: safeLink,
        overview: (item.contentSnippet || 'Check out my latest project on Behance.').slice(0, 300),
        challenge: 'See full details on Behance.',
        solution: 'See full details on Behance.',
        results: ['Viewed on Behance'],
        gallery: [imageUrl]
      };
    });

    return NextResponse.json(
      { projects },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }
    );
  } catch (error) {
    console.error('[api/behance] Error fetching Behance RSS:', error);
    return NextResponse.json({ projects: [] }, { status: 502 });
  }
}

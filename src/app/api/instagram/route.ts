import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "URL is required." }, { status: 400 });
    }

    const instagramPattern =
      /instagram\.com\/(p|reel|reels|tv)\/([a-zA-Z0-9_-]+)/;
    if (!instagramPattern.test(url)) {
      return NextResponse.json(
        { error: "Invalid Instagram post URL." },
        { status: 400 }
      );
    }

    const oembedUrl = `https://graph.facebook.com/v18.0/instagram_oembed?url=${encodeURIComponent(url)}&access_token=&fields=thumbnail_url,author_name,title`;

    try {
      const response = await fetch(oembedUrl, {
        headers: { "User-Agent": "CS-Free-Social-Media-Tools/1.0" },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.thumbnail_url) {
          return NextResponse.json({
            imageUrl: data.thumbnail_url,
            title: data.title || "Instagram Post",
            author: data.author_name || "Unknown",
          });
        }
      }
    } catch {
      // oEmbed failed, try alternative approach
    }

    const pageResponse = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; CS-Free-Social-Media-Tools/1.0; +https://free-social-media-tools.thecodesplitter.com)",
        Accept: "text/html",
      },
    });

    if (!pageResponse.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to access this post. It may be private or unavailable.",
        },
        { status: 404 }
      );
    }

    const html = await pageResponse.text();

    const ogImageMatch = html.match(
      /property="og:image" content="([^"]+)"/
    );
    const ogTitleMatch = html.match(
      /property="og:title" content="([^"]+)"/
    );

    if (ogImageMatch) {
      return NextResponse.json({
        imageUrl: ogImageMatch[1].replace(/&amp;/g, "&"),
        title: ogTitleMatch?.[1]?.replace(/&amp;/g, "&") || "Instagram Post",
        author: "Instagram User",
      });
    }

    return NextResponse.json(
      {
        error:
          "Could not extract image from this post. The content may be private or restricted.",
      },
      { status: 404 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}

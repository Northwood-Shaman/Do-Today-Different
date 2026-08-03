export async function GET() {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const playlistId = process.env.YOUTUBE_PLAYLIST_ID;

    if (!apiKey || !playlistId) {
      return Response.json(
        { error: "Missing YouTube API key or playlist ID" },
        { status: 500 }
      );
    }

    // Paginate through all playlist items using contentDetails (videoPublishedAt)
    // and status (privacyStatus) — snippet.publishedAt is when added to playlist, not publish date
    let allItems: any[] = [];
    let pageToken: string | undefined;
    let pageCount = 0;
    const maxPages = 20; // 20 * 50 = 1000 items max

    do {
      const queryParams = new URLSearchParams({
        playlistId,
        part: "contentDetails,status",
        maxResults: "50",
        key: apiKey,
        ...(pageToken && { pageToken }),
      });

      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/playlistItems?${queryParams}`,
        { next: { revalidate: 3600 } }
      );

      if (!res.ok) {
        const errorText = await res.text();
        return Response.json(
          { error: `Failed to fetch playlist: ${errorText}` },
          { status: 500 }
        );
      }

      const data = await res.json();

      if (data.error) {
        return Response.json(
          { error: `YouTube API error: ${JSON.stringify(data.error)}` },
          { status: 500 }
        );
      }

      if (!data.items || data.items.length === 0) break;

      // Only keep public videos
      const publicItems = data.items.filter(
        (item: any) => item.status?.privacyStatus === "public"
      );

      allItems = allItems.concat(publicItems);
      pageToken = data.nextPageToken;
      pageCount++;
    } while (pageToken && pageCount < maxPages);

    if (allItems.length === 0) {
      return Response.json(
        { error: "No public videos found in playlist" },
        { status: 500 }
      );
    }

    // Sort by videoPublishedAt (actual publish date) descending
    allItems.sort((a: any, b: any) => {
      const dateA = new Date(a.contentDetails.videoPublishedAt).getTime();
      const dateB = new Date(b.contentDetails.videoPublishedAt).getTime();
      return dateB - dateA;
    });

    const videoId = allItems[0].contentDetails.videoId;
    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

    return Response.json({ videoId, embedUrl, watchUrl });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error:", errorMessage);
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}

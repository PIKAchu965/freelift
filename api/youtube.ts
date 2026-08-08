type Request = {
  method?: string;
  query?: {
    exercise?: string | string[];
  };
};

type Response = {
  status: (code: number) => Response;
  json: (data: unknown) => Response;
};

type YouTubeItem = {
  id?: {
    videoId?: string;
  };
  snippet?: {
    title?: string;
  };
};

type YouTubeResponse = {
  items?: YouTubeItem[];
};

declare const process: {
  env: {
    YOUTUBE_API_KEY?: string;
  };
};

export default async function handler(
  req: Request,
  res: Response
) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  const exercise = req.query?.exercise;

  if (
    typeof exercise !== "string" ||
    !exercise.trim()
  ) {
    return res.status(400).json({
      error: "Exercise name is required",
    });
  }

  const apiKey =
    process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error:
        "YouTube API key is not configured",
    });
  }

  try {
    const query = encodeURIComponent(
      `"${exercise}" exercise proper form demonstration`
    );

    const url =
      `https://www.googleapis.com/youtube/v3/search` +
      `?part=snippet` +
      `&q=${query}` +
      `&type=video` +
      `&videoEmbeddable=true` +
      `&videoSyndicated=true` +
      `&maxResults=10` +
      `&key=${apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({
        error:
          "YouTube API request failed",
      });
    }

    const data =
      (await response.json()) as YouTubeResponse;

    const video = data.items?.find(
      (item) => item.id?.videoId
    );

    if (!video?.id?.videoId) {
      return res.status(404).json({
        error:
          "No embeddable video found",
      });
    }

    return res.status(200).json({
      videoId: video.id.videoId,
      title:
        video.snippet?.title ?? "",
    });
  } catch (error) {
    console.error(
      "YouTube search failed:",
      error
    );

    return res.status(500).json({
      error:
        "Failed to search YouTube",
    });
  }
}
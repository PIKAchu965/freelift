const USED_VIDEO_KEY = "freelift-used-youtube-videos";

function getUsedVideos(): string[] {
  try {
    const saved = localStorage.getItem(USED_VIDEO_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveUsedVideo(videoId: string) {
  const used = getUsedVideos();

  if (!used.includes(videoId)) {
    localStorage.setItem(
      USED_VIDEO_KEY,
      JSON.stringify([...used, videoId])
    );
  }
}

type YouTubeResult = {
  videoId: string;
  title: string;
};

export async function findExerciseVideo(
  exerciseName: string
): Promise<string | null> {
  const cacheKey =
    `freelift-youtube-${exerciseName}`;

  const cached =
    localStorage.getItem(cacheKey);

  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(
      `/api/youtube?exercise=${encodeURIComponent(
        exerciseName
      )}`
    );

    if (!response.ok) {
      console.error(
        "YouTube search failed:",
        response.status
      );

      return null;
    }

    const data =
      (await response.json()) as YouTubeResult;

    if (!data.videoId) {
      return null;
    }

    saveUsedVideo(data.videoId);

    localStorage.setItem(
      cacheKey,
      data.videoId
    );

    return data.videoId;
  } catch (error) {
    console.error(
      "Failed to find exercise video:",
      error
    );

    return null;
  }
}
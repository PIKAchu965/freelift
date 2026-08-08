import { useEffect, useState } from "react";
import { findExerciseVideo } from "../utils/youtube";

type ExerciseVideoProps = {
  exerciseName: string;
  localAnimation?: string;
};

type VideoState = {
  status: "loading" | "found" | "not-found";
  youtubeId: string | null;
};

export default function ExerciseVideo({
  exerciseName,
  localAnimation,
}: ExerciseVideoProps) {
  const [videoState, setVideoState] =
    useState<VideoState>(() => ({
      status: localAnimation
        ? "found"
        : "loading",
      youtubeId: null,
    }));

  useEffect(() => {
    if (localAnimation) {
      return;
    }

    let cancelled = false;

    findExerciseVideo(exerciseName)
      .then((videoId) => {
        if (cancelled) {
          return;
        }

        if (videoId) {
          setVideoState({
            status: "found",
            youtubeId: videoId,
          });
        } else {
          setVideoState({
            status: "not-found",
            youtubeId: null,
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setVideoState({
            status: "not-found",
            youtubeId: null,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [exerciseName, localAnimation]);

  /* =======================================================
     FREE50 ANIMATION
  ======================================================= */

  if (localAnimation) {
    return (
      <div className="flex min-h-[320px] items-center justify-center bg-white">
        <video
          key={localAnimation}
          src={localAnimation}
          autoPlay
          loop
          muted
          playsInline
          controls
          className="block max-h-[520px] w-full object-contain"
        />
      </div>
    );
  }

  /* =======================================================
     YOUTUBE LOADING
  ======================================================= */

  if (videoState.status === "loading") {
    return (
      <div className="flex min-h-[320px] items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />

          <p className="mt-5 text-sm font-bold text-slate-500">
            Finding exercise demonstration...
          </p>
        </div>
      </div>
    );
  }

  /* =======================================================
     EMBEDDED YOUTUBE
  ======================================================= */

  if (
    videoState.status === "found" &&
    videoState.youtubeId
  ) {
    return (
      <div className="aspect-video w-full bg-black">
        <iframe
          key={videoState.youtubeId}
          src={`https://www.youtube.com/embed/${videoState.youtubeId}?rel=0&modestbranding=1`}
          title={`${exerciseName} exercise demonstration`}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  /* =======================================================
     NO VIDEO FOUND
  ======================================================= */

  return (
    <div className="flex min-h-[320px] items-center justify-center bg-slate-950 px-6 text-center">
      <div className="max-w-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800 text-3xl">
          🎥
        </div>

        <p className="mt-5 text-xl font-black text-white">
          Demo unavailable
        </p>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          We couldn't find an embeddable
          demonstration for this exercise.
        </p>
      </div>
    </div>
  );
}
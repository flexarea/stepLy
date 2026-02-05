import { useState, useEffect } from "react";

export function useVideoStepSync(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  steps: { timestamp: number; description: string }[] | undefined
) {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  useEffect(() => {
    const video = videoRef?.current;

    if (!video) return;

    const handleTimeUpdate = () => {
      const time = video.currentTime;

      if (!steps?.length) return;

      const newIndex: number = steps.findIndex((s, i) => {
        const next = steps[i + 1];
        return time >= s.timestamp && (!next || time < next.timestamp);
      });

      const safeIndex = newIndex === -1 ? 0 : newIndex;

      setCurrentStepIndex((prev) => (prev !== safeIndex ? safeIndex : prev));
    };
    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [videoRef, steps]);
  return currentStepIndex;
}

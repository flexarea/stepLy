// calclate coordinate of clamp upn click during seeking

import { ActionTimeStamps } from "@/types/video";

export const clamp = (min: number, max: number, value: number): number => {
  return Math.max(min, Math.min(value, max));
};

export const calculateProgressFromClick = (
  clientX: number,
  rect: DOMRect
): number => {
  const clickX = clamp(0, rect.width, clientX - rect.left);
  return (clickX / rect.width) * 100;
};

export const calculateNewTime = (
  progressPercentage: number,
  duration: number
): number => {
  const time = (progressPercentage / 100) * duration;
  return Number.isFinite(time) ? time : 0;
};

export const safePlay = async (video: HTMLVideoElement) => {
  try {
    await video.play();
  } catch (error) {
    // Play was interrupted - this is fine, just ignore it
    // Only log if it's not an AbortError (which happens during seeks)
    if (error instanceof DOMException && error.name !== "AbortError") {
      console.warn("Video play failed:", error);
    }
  }
};

export const sortSteps = (currentVideo: ActionTimeStamps) => {
  if (!currentVideo) return;
  return Object.entries(currentVideo)
    .map(([time, desc]) => ({ timestamp: Number(time), description: desc }))
    .sort((a, b) => a.timestamp - b.timestamp);
};

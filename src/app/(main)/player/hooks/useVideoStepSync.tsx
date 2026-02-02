import { useState, useEffect } from 'react'
import { ActionTimeStamps } from '@/components/stepper/default';

export function useVideoStepSync(
	videoRef: React.RefObject<HTMLVideoElement>,
	steps: { timestamp: number, description: string }[]
) {
	const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

	useEffect(() => {
		const video = videoRef.current

		if (!video) return;

		const handleTimeUpdate = () => {
			const time = video.currentTime
			const newIndex: number = steps.findIndex((s, i) => {
				const next = steps[i + 1]
				return time >= s.timestamp && (!next || time < next.timestamp)
			})

			if (newIndex !== -1) {
				setCurrentStepIndex(prev => (prev !== newIndex ? newIndex : prev));
			}

		}
		video.addEventListener('timeupdate', handleTimeUpdate)
		return () => video.removeEventListener('timeupdate', handleTimeUpdate)
	}, [videoRef, steps])
	return currentStepIndex
}

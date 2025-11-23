// calclate coordinate of clamp upn click during seeking

export const clamp = (
	min: number,
	max: number,
	value: number
): number => {
	return Math.max(min, Math.min(value, max));
}

export const calculateProgressFromClick = (
	clientX: number,
	rect: DOMRect
): number => {
	const clickX = clamp(0, rect.width, (clientX - rect.left))
	return (clickX / rect.width) * 100;
}

export const calculateNewTime = (
	progressPercentage: number,
	duration: number
): number => {
	const time = (progressPercentage / 100) * duration;
	return Number.isFinite(time) ? time : 0;
}

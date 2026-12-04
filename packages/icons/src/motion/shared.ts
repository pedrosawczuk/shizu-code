import { useEffect, useLayoutEffect } from 'react'
import {
	cancelAnimation,
	Easing,
	useReducedMotion,
	useSharedValue,
	withRepeat,
	withTiming,
} from 'react-native-reanimated'
import { type IconProps, palette, type Tone } from '../create-icon'

export interface LoopProps extends IconProps {
	playing?: boolean
}

export function useLoop(playing: boolean, duration: number) {
	const reduced = useReducedMotion()
	const active = playing && !reduced
	const progress = useSharedValue(0)
	useEffect(() => {
		if (!active) return
		progress.set(0)
		progress.set(
			withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1),
		)
		return () => cancelAnimation(progress)
	}, [active, duration, progress])
	return { active, progress }
}

export const toneColor = ({ color, colors }: IconProps, tone: Tone) =>
	colors?.[tone] ?? color ?? palette.light.default[tone]

export const stroke = {
	fill: 'none',
	strokeWidth: 1.6,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
} as const

export interface EventProps extends IconProps {
	playKey?: number
}

export function useOnce(playKey: number | undefined, duration: number) {
	const reduced = useReducedMotion()
	const active = !!playKey && !reduced
	const progress = useSharedValue(active ? 0 : 1)
	useLayoutEffect(() => {
		if (!playKey || reduced) return
		progress.set(0)
		progress.set(withTiming(1, { duration, easing: Easing.linear }))
		return () => cancelAnimation(progress)
	}, [playKey, reduced, duration, progress])
	return { active, progress }
}

export function part(p: number, from: number, to: number) {
	'worklet'
	const t = Math.min(Math.max((p - from) / (to - from), 0), 1)
	return 1 - (1 - t) ** 3
}

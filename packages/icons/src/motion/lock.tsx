import { useLayoutEffect, useState } from 'react'
import { View } from 'react-native'
import Animated, {
	Easing,
	useAnimatedProps,
	useAnimatedStyle,
	useReducedMotion,
	useSharedValue,
	withTiming,
} from 'react-native-reanimated'
import Svg, { Path, Rect } from 'react-native-svg'
import { LockedIcon } from '../icons/locked'
import { LockedLineIcon } from '../icons/locked-line'
import { UnlockedIcon } from '../icons/unlocked'
import { UnlockedLineIcon } from '../icons/unlocked-line'
import { type EventProps, stroke, toneColor, useOnce } from './shared'

const AnimatedPath = Animated.createAnimatedComponent(Path)
const box = { x: 4.5, width: 15, height: 9.5, rx: 2.5 }

function shackle(k: number, lift: number) {
	'worklet'
	const a = (6.5 * k * Math.PI) / 180
	const r = (x: number, y: number) => {
		const dx = x - 8
		const dy = y - 10
		return `${8 + dx * Math.cos(a) + dy * Math.sin(a)} ${10 - lift - dx * Math.sin(a) + dy * Math.cos(a)}`
	}
	return `M8 10L${r(8, 7.5)}C${r(8, 5)} ${r(9.75, 3.25)} ${r(12, 3.25)}C${r(14.25, 3.25)} ${r(16, 5)} ${r(16, 7.5)}L${r(16, 10 - 2.5 * k)}`
}

export function AnimatedLockIcon({
	locked,
	playKey,
	...props
}: EventProps & { locked: boolean }) {
	const size = Number(props.size ?? 24)
	const reduced = useReducedMotion()
	const [first] = useState(locked)
	const [changed, setChanged] = useState(false)
	if (!changed && locked !== first) setChanged(true)

	const open = useSharedValue(first ? 0 : 1)
	const settle = useSharedValue(1)
	useLayoutEffect(() => {
		if (!changed) return
		const ms = locked ? 300 : 450
		open.set(
			withTiming(locked ? 0 : 1, {
				duration: locked ? 200 : ms,
				easing: Easing.bezier(0.77, 0, 0.175, 1),
			}),
		)
		settle.set(0)
		settle.set(withTiming(1, { duration: ms, easing: Easing.linear }))
	}, [changed, locked, open, settle])
	const sway = useOnce(locked ? playKey : 0, 300)

	const arc = useAnimatedProps(() => {
		const k = open.get()
		return { d: shackle(k, locked ? 0 : 0.8 * Math.sin(Math.PI * k)) }
	})
	const body = useAnimatedStyle(() => {
		const p = settle.get()
		const t = locked ? (p - 0.65) / 0.35 : p / 0.35
		const squeeze = t > 0 && t < 1 ? Math.sin(Math.PI * t) : 0
		return { transform: [{ scaleY: 1 - 0.06 * squeeze }] }
	})
	const rotate = useAnimatedStyle(() => {
		const p = sway.progress.get()
		return {
			transform: [{ rotate: `${8 * Math.sin(3 * Math.PI * p) * (1 - p)}deg` }],
		}
	})

	const small = size <= 20
	if (reduced || small || (!changed && !sway.active)) {
		const Static = locked
			? small
				? LockedLineIcon
				: LockedIcon
			: small
				? UnlockedLineIcon
				: UnlockedIcon
		return <Static {...props} />
	}

	const line = toneColor(props, 'line')
	const fill = toneColor(props, 'body')
	const edge = toneColor(props, 'edge')
	const layer = { position: 'absolute', width: size, height: size } as const
	return (
		<Animated.View
			style={[{ width: size, height: size }, rotate]}
			accessible={!!props.title}
			accessibilityRole={props.title ? 'image' : undefined}
			accessibilityLabel={props.title}
		>
			<View style={layer}>
				<Svg width={size} height={size} viewBox="0 0 24 24">
					<AnimatedPath animatedProps={arc} {...stroke} stroke={line} />
				</Svg>
			</View>
			<Animated.View
				style={[
					layer,
					{ transformOrigin: [size / 2, (size * 21) / 24, 0] },
					body,
				]}
			>
				<Svg width={size} height={size} viewBox="0 0 24 24">
					<Rect {...box} y={11.5} {...stroke} fill={edge} stroke={edge} />
					<Rect {...box} y={10} {...stroke} fill={fill} stroke={line} />
					<Path d="M12 13.5V16" {...stroke} stroke={line} />
				</Svg>
			</Animated.View>
		</Animated.View>
	)
}

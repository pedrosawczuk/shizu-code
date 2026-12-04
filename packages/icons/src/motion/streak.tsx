import { View } from 'react-native'
import Animated, {
	type SharedValue,
	useAnimatedProps,
} from 'react-native-reanimated'
import Svg, { Circle, Path } from 'react-native-svg'
import { StreakIcon } from '../icons/streak'
import { StreakLineIcon } from '../icons/streak-line'
import { type LoopProps, stroke, toneColor, useLoop } from './shared'
import { PEACH, sparkBoost } from './sparks'

const AnimatedPath = Animated.createAnimatedComponent(Path)
const AnimatedCircle = Animated.createAnimatedComponent(Circle)

export function flame(dx: number, dy: number) {
	'worklet'
	return `M${12 + dx} ${3 + dy}C${13 + dx / 2} ${7 + dy} 19 ${8.5 + dy} 19 ${13.25 + dy}C19 ${16.75 + dy} 15.9 ${19.5 + dy} 12 ${19.5 + dy}C8.1 ${19.5 + dy} 5 ${16.75 + dy} 5 ${13.25 + dy}C5 ${11 + dy} 6.25 ${9.25 + dy} 7.75 ${8 + dy}C8 ${9.75 + dy} 8.75 ${10.75 + dy} 10 ${11.25 + dy}C9.5 ${8 + dy} ${10.25 + dx / 2} ${5 + dy} ${12 + dx} ${3 + dy}Z`
}

const CORE =
	'M12 11.5C13 13.25 15 14 15 15.75C15 17.25 13.65 18 12 18C10.35 18 9 17.25 9 15.75C9 14 11 13.25 12 11.5Z'

function tip(p: number) {
	'worklet'
	const a = p * 2 * Math.PI
	return 0.9 * Math.sin(a) + 0.3 * Math.sin(2 * a)
}

function useSpark(
	progress: SharedValue<number>,
	x: number,
	y: number,
	mx: number,
	my: number,
	at: number,
) {
	return useAnimatedProps(() => {
		const t = ((progress.get() + at) % 1) / 0.6
		if (t >= 1) return { cx: x, cy: y, opacity: 0 }
		const rise = 1 - (1 - t) ** 2
		return {
			cx: x + mx * t * t,
			cy: y + my * rise,
			opacity: Math.sin(Math.PI * t),
		}
	})
}

export function AnimatedStreakIcon({ playing = true, ...props }: LoopProps) {
	const { size = 24 } = props
	const { active, progress } = useLoop(playing, 1600)
	const top = useAnimatedProps(() => ({ d: flame(tip(progress.get()), 0) }))
	const lip = useAnimatedProps(() => ({ d: flame(tip(progress.get()), 1.5) }))
	const core = useAnimatedProps(() => ({
		opacity: 0.22 * (1 - Math.cos(progress.get() * 2 * Math.PI)),
	}))

	const spark1 = useSpark(progress, 14, 5, 2, -3.5, 0)
	const spark2 = useSpark(progress, 10, 4.5, -1.8, -3, 0.66)
	const spark3 = useSpark(progress, 12.5, 2.5, 1, -1.5, 0.33)

	if (size <= 20) return <StreakLineIcon {...props} />
	if (!active) return <StreakIcon {...props} />

	const line = toneColor(props, 'line')
	const body = toneColor(props, 'body')
	const edge = toneColor(props, 'edge')
	return (
		<View
			accessible={!!props.title}
			accessibilityRole={props.title ? 'image' : undefined}
			accessibilityLabel={props.title}
		>
			<Svg width={size} height={size} viewBox="0 0 24 24">
				<AnimatedPath
					animatedProps={lip}
					{...stroke}
					fill={edge}
					stroke={edge}
				/>
				<AnimatedPath
					animatedProps={top}
					{...stroke}
					fill={body}
					stroke={line}
				/>
				<AnimatedPath animatedProps={core} d={CORE} fill="#FFFFFF" />
				<AnimatedCircle
					animatedProps={spark1}
					r={0.7 * sparkBoost(size)}
					fill={PEACH}
				/>
				<AnimatedCircle
					animatedProps={spark2}
					r={0.6 * sparkBoost(size)}
					fill={PEACH}
				/>
				<AnimatedCircle
					animatedProps={spark3}
					r={0.5 * sparkBoost(size)}
					fill={PEACH}
				/>
			</Svg>
		</View>
	)
}

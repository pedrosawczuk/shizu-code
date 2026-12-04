import Animated, { useAnimatedProps } from 'react-native-reanimated'
import { Path } from 'react-native-svg'
import { StreakPauseIcon } from '../icons/streak-pause'
import { StreakPauseLineIcon } from '../icons/streak-pause-line'
import { Frame } from './frame'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'
import { flame } from './streak'

const AnimatedPath = Animated.createAnimatedComponent(Path)

export function AnimatedStreakPauseIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 600)
	const sway = (p: number) => {
		'worklet'
		const t = Math.min(p / 0.7, 1)
		return 1.1 * Math.sin(3 * Math.PI * t) * (1 - t)
	}
	const top = useAnimatedProps(() => ({ d: flame(sway(progress.get()), 0) }))
	const lip = useAnimatedProps(() => ({ d: flame(sway(progress.get()), 1.5) }))
	const bars = useAnimatedProps(() => ({
		opacity: part(progress.get(), 0.6, 1),
	}))

	if (size <= 20) return <StreakPauseLineIcon {...props} />
	if (!active) return <StreakPauseIcon {...props} />

	const line = toneColor(props, 'line')
	const body = toneColor(props, 'body')
	const edge = toneColor(props, 'edge')
	return (
		<Frame size={size} title={props.title}>
			<AnimatedPath animatedProps={lip} {...stroke} fill={edge} stroke={edge} />
			<AnimatedPath animatedProps={top} {...stroke} fill={body} stroke={line} />
			<AnimatedPath
				animatedProps={bars}
				d="M10.25 13.25V16.5M13.75 13.25V16.5"
				{...stroke}
				stroke={line}
			/>
		</Frame>
	)
}

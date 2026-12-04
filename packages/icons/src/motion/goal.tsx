import Animated, {
	type SharedValue,
	useAnimatedProps,
} from 'react-native-reanimated'
import { Path, Rect } from 'react-native-svg'
import { GoalIntenseIcon } from '../icons/goal-intense'
import { GoalIntenseLineIcon } from '../icons/goal-intense-line'
import { GoalLightIcon } from '../icons/goal-light'
import { GoalLightLineIcon } from '../icons/goal-light-line'
import { GoalNormalIcon } from '../icons/goal-normal'
import { GoalNormalLineIcon } from '../icons/goal-normal-line'
import { Frame } from './frame'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'

const AnimatedRect = Animated.createAnimatedComponent(Rect)
const BARS = [
	{ x: 3.5, height: 5.5 },
	{ x: 10, height: 10 },
	{ x: 16.5, height: 15 },
]
const GOALS = {
	light: {
		bars: 1,
		Static: GoalLightIcon,
		Line: GoalLightLineIcon,
		missing: 'M10 19.5H14M16.5 19.5H20.5',
	},
	normal: {
		bars: 2,
		Static: GoalNormalIcon,
		Line: GoalNormalLineIcon,
		missing: 'M16.5 19.5H20.5',
	},
	intense: {
		bars: 3,
		Static: GoalIntenseIcon,
		Line: GoalIntenseLineIcon,
		missing: '',
	},
}

function Bar({
	progress,
	bar,
	index,
	lip,
	fill,
	color,
}: {
	progress: SharedValue<number>
	bar: (typeof BARS)[number]
	index: number
	lip: number
	fill: string
	color: string
}) {
	const { x, height } = bar
	const props = useAnimatedProps(() => {
		const t = part(progress.get(), index * 0.25, index * 0.25 + 0.5)
		const h = height * (0.4 + 0.6 * t)
		return { y: 19.5 + lip - h, height: h, opacity: t }
	})
	return (
		<AnimatedRect
			animatedProps={props}
			x={x}
			width={4}
			rx={1.5}
			{...stroke}
			fill={fill}
			stroke={color}
		/>
	)
}

export function AnimatedGoalIcon({
	goal,
	playKey,
	...props
}: EventProps & { goal: keyof typeof GOALS }) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 600)
	const { bars, Static, Line, missing } = GOALS[goal]

	if (size <= 20) return <Line {...props} />
	if (!active) return <Static {...props} />

	const line = toneColor(props, 'line')
	const body = toneColor(props, 'body')
	const edge = toneColor(props, 'edge')
	return (
		<Frame size={size} title={props.title}>
			{BARS.slice(0, bars).map((bar, i) => (
				<Bar
					key={`lip${bar.x}`}
					bar={bar}
					progress={progress}
					index={i}
					lip={1.5}
					fill={edge}
					color={edge}
				/>
			))}
			{BARS.slice(0, bars).map((bar, i) => (
				<Bar
					key={bar.x}
					bar={bar}
					progress={progress}
					index={i}
					lip={0}
					fill={body}
					color={line}
				/>
			))}
			{missing !== '' && <Path d={missing} {...stroke} stroke={line} />}
		</Frame>
	)
}

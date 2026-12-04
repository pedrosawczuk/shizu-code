import Animated, {
	type SharedValue,
	useAnimatedProps,
} from 'react-native-reanimated'
import { Path, Rect } from 'react-native-svg'
import { ExampleIcon } from '../icons/example'
import { ExampleLineIcon } from '../icons/example-line'
import { Frame } from './frame'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'

const AnimatedPath = Animated.createAnimatedComponent(Path)
const box = { x: 3.5, width: 17, height: 15.5, rx: 2.5 }

function Line({
	progress,
	d,
	length,
	from,
	color,
}: {
	progress: SharedValue<number>
	d: string
	length: number
	from: number
	color: string
}) {
	const props = useAnimatedProps(() => {
		const t = part(progress.get(), from, from + 0.4)
		return { strokeDashoffset: length * (1 - t), opacity: t > 0 ? 1 : 0 }
	})
	return (
		<AnimatedPath
			animatedProps={props}
			d={d}
			{...stroke}
			stroke={color}
			strokeDasharray={[length, length + 2]}
		/>
	)
}

export function AnimatedExampleIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 600)

	if (size <= 20) return <ExampleLineIcon {...props} />
	if (!active) return <ExampleIcon {...props} />

	const line = toneColor(props, 'line')
	const body = toneColor(props, 'body')
	const edge = toneColor(props, 'edge')
	return (
		<Frame size={size} title={props.title}>
			<Rect {...box} y={5.5} {...stroke} fill={edge} stroke={edge} />
			<Rect {...box} y={4} {...stroke} fill={body} stroke={line} />
			<Line progress={progress} d="M7 8H12" length={5} from={0} color={line} />
			<Line
				progress={progress}
				d="M10 11.75H17"
				length={7}
				from={0.3}
				color={line}
			/>
			<Line
				progress={progress}
				d="M7 15.5H13"
				length={6}
				from={0.6}
				color={line}
			/>
		</Frame>
	)
}

import { View } from 'react-native'
import Animated, { useAnimatedProps } from 'react-native-reanimated'
import Svg, { Circle, Path } from 'react-native-svg'
import { CorrectIcon } from '../icons/correct'
import { CorrectLineIcon } from '../icons/correct-line'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)
const AnimatedPath = Animated.createAnimatedComponent(Path)
const RING = 2 * Math.PI * 8.25
const CHECK = 'M8 11.5L11 14.5L16.25 8.75'
const CHECK_LENGTH = 12.03

export function AnimatedCorrectIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 400)
	const ring = useAnimatedProps(() => ({
		strokeDashoffset: RING * (1 - part(progress.get(), 0, 0.65)),
	}))
	const fill = useAnimatedProps(() => ({
		opacity: part(progress.get(), 0, 0.5),
	}))
	const check = useAnimatedProps(() => {
		const t = part(progress.get(), 0.4, 1)

		return { strokeDashoffset: CHECK_LENGTH * (1 - t), opacity: t > 0 ? 1 : 0 }
	})

	if (size <= 20) return <CorrectLineIcon {...props} />
	if (!active) return <CorrectIcon {...props} />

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
				<AnimatedCircle
					animatedProps={fill}
					cx={12}
					cy={12.75}
					r={8.25}
					{...stroke}
					fill={edge}
					stroke={edge}
				/>
				<AnimatedCircle
					animatedProps={fill}
					cx={12}
					cy={11.25}
					r={8.25}
					fill={body}
				/>
				<AnimatedCircle
					animatedProps={ring}
					cx={12}
					cy={11.25}
					r={8.25}
					{...stroke}
					stroke={line}
					strokeDasharray={[RING, RING]}
					transform="rotate(-90 12 11.25)"
				/>
				<AnimatedPath
					animatedProps={check}
					d={CHECK}
					{...stroke}
					stroke={line}
					strokeDasharray={[CHECK_LENGTH, CHECK_LENGTH + 2]}
				/>
			</Svg>
		</View>
	)
}

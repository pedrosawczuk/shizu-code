import { View } from 'react-native'
import Animated, {
	useAnimatedProps,
	useAnimatedStyle,
} from 'react-native-reanimated'
import Svg, { Path, Rect } from 'react-native-svg'
import { WrongIcon } from '../icons/wrong'
import { WrongLineIcon } from '../icons/wrong-line'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'

const AnimatedPath = Animated.createAnimatedComponent(Path)
const LENGTH = 8.49
const box = { x: 3.75, width: 16.5, height: 16.5, rx: 5.5 }

export function AnimatedWrongIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 400)
	const fade = useAnimatedStyle(() => ({
		opacity: part(progress.get(), 0, 0.5),
	}))
	const first = useAnimatedProps(() => {
		const t = part(progress.get(), 0.3, 0.75)
		return { strokeDashoffset: LENGTH * (1 - t), opacity: t > 0 ? 1 : 0 }
	})
	const second = useAnimatedProps(() => {
		const t = part(progress.get(), 0.55, 1)
		return { strokeDashoffset: LENGTH * (1 - t), opacity: t > 0 ? 1 : 0 }
	})

	if (size <= 20) return <WrongLineIcon {...props} />
	if (!active) return <WrongIcon {...props} />

	const line = toneColor(props, 'line')
	const body = toneColor(props, 'body')
	const edge = toneColor(props, 'edge')
	const dash = [LENGTH, LENGTH + 2]
	return (
		<Animated.View style={fade}>
			<View
				accessible={!!props.title}
				accessibilityRole={props.title ? 'image' : undefined}
				accessibilityLabel={props.title}
			>
				<Svg width={size} height={size} viewBox="0 0 24 24">
					<Rect {...box} y={4.5} {...stroke} fill={edge} stroke={edge} />
					<Rect {...box} y={3} {...stroke} fill={body} stroke={line} />
					<AnimatedPath
						animatedProps={first}
						d="M9 8.25L15 14.25"
						{...stroke}
						stroke={line}
						strokeDasharray={dash}
					/>
					<AnimatedPath
						animatedProps={second}
						d="M15 8.25L9 14.25"
						{...stroke}
						stroke={line}
						strokeDasharray={dash}
					/>
				</Svg>
			</View>
		</Animated.View>
	)
}

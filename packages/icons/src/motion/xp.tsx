import { View } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { XpIcon } from '../icons/xp'
import { XpLineIcon } from '../icons/xp-line'
import { type EventProps, useOnce } from './shared'
import { type Spark, Sparks } from './sparks'

const SPARKS: readonly Spark[] = [
	[7, 7, -4, -3.5, 1.2, 0],
	[17, 6, 4, -3, 1.1, 0.12],
	[17, 15.5, 4.5, 2, 1, 0.24],
]

export function AnimatedXpIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 500)
	const pulse = useAnimatedStyle(() => ({
		transform: [
			{
				scale: 1 + 0.12 * Math.sin(Math.PI * Math.min(progress.get() / 0.6, 1)),
			},
		],
	}))

	if (size <= 20) return <XpLineIcon {...props} />
	if (!active) return <XpIcon {...props} />

	return (
		<View style={{ width: size, height: size }}>
			<Animated.View style={pulse}>
				<XpIcon {...props} />
			</Animated.View>
			<Sparks progress={progress} sparks={SPARKS} size={size} />
		</View>
	)
}

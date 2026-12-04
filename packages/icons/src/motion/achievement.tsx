import { View } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { AchievementIcon } from '../icons/achievement'
import { AchievementLineIcon } from '../icons/achievement-line'
import { type EventProps, useOnce } from './shared'
import { type Spark, Sparks } from './sparks'

const SPARKS: readonly Spark[] = [
	[5.5, 4.5, -3, -2.5, 1.2, 0.25],
	[12, 2.5, 0, -1.3, 1, 0.4],
	[18.5, 4.5, 3, -2.5, 1.1, 0.32],
]

export function AnimatedAchievementIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 600)
	const rise = useAnimatedStyle(() => {
		const wave = Math.sin(Math.PI * Math.min(progress.get() / 0.7, 1))
		return {
			transform: [
				{ translateY: (-2 * wave * size) / 24 },
				{ scale: 1 + 0.1 * wave },
			],
		}
	})

	if (size <= 20) return <AchievementLineIcon {...props} />
	if (!active) return <AchievementIcon {...props} />

	return (
		<View style={{ width: size, height: size }}>
			<Animated.View style={rise}>
				<AchievementIcon {...props} />
			</Animated.View>
			<Sparks progress={progress} sparks={SPARKS} size={size} />
		</View>
	)
}

import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { SolutionIcon } from '../icons/solution'
import { SolutionLineIcon } from '../icons/solution-line'
import { type EventProps, part, useOnce } from './shared'

export function AnimatedSolutionIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 450)
	const fit = useAnimatedStyle(() => {
		const left = 1 - part(progress.get(), 0, 1)
		const unit = Number(size) / 24
		return {
			opacity: 1 - 0.6 * left,
			transform: [
				{ translateX: 2.5 * unit * left },
				{ translateY: -2.5 * unit * left },
				{ rotate: `${10 * left}deg` },
			],
		}
	})

	if (size <= 20) return <SolutionLineIcon {...props} />
	if (!active) return <SolutionIcon {...props} />

	return (
		<Animated.View style={fit}>
			<SolutionIcon {...props} />
		</Animated.View>
	)
}

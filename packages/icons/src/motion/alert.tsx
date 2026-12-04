import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { AlertIcon } from '../icons/alert'
import { AlertLineIcon } from '../icons/alert-line'
import { type EventProps, useOnce } from './shared'

export function AnimatedAlertIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 400)
	const pulse = useAnimatedStyle(() => ({
		transform: [{ scale: 1 + 0.1 * Math.sin(Math.PI * progress.get()) }],
	}))

	if (size <= 20) return <AlertLineIcon {...props} />
	if (!active) return <AlertIcon {...props} />

	return (
		<Animated.View style={pulse}>
			<AlertIcon {...props} />
		</Animated.View>
	)
}

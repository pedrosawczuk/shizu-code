import { View } from 'react-native'
import Animated, { useAnimatedProps } from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'
import { PlayIcon } from '../icons/play'
import { PlayLineIcon } from '../icons/play-line'
import { type LoopProps, toneColor, useLoop } from './shared'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

export function AnimatedPlayIcon({ playing = true, ...props }: LoopProps) {
	const { size = 24 } = props
	const { active, progress } = useLoop(playing, 2000)
	const halo = useAnimatedProps(() => {
		const breath = (1 - Math.cos(2 * Math.PI * progress.get())) / 2
		return { r: 9.5 + 2.5 * breath, opacity: 0.22 * breath }
	})

	if (size <= 20) return <PlayLineIcon {...props} />
	if (!active) return <PlayIcon {...props} />

	return (
		<View style={{ width: size, height: size }}>
			<Svg
				width={size}
				height={size}
				viewBox="0 0 24 24"
				style={{ position: 'absolute' }}
			>
				<AnimatedCircle
					animatedProps={halo}
					cx={12}
					cy={12}
					fill={toneColor(props, 'line')}
				/>
			</Svg>
			<PlayIcon {...props} />
		</View>
	)
}

import { View } from 'react-native'
import Animated, { useAnimatedProps } from 'react-native-reanimated'
import Svg, { Circle, Path } from 'react-native-svg'
import { HintIcon } from '../icons/hint'
import { HintLineIcon } from '../icons/hint-line'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)
const AnimatedPath = Animated.createAnimatedComponent(Path)

export function AnimatedHintIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 600)
	const glow = useAnimatedProps(() => ({
		opacity: 0.25 * Math.sin(Math.PI * progress.get()),
	}))
	const rays = useAnimatedProps(() => ({
		opacity: Math.sin(Math.PI * part(progress.get(), 0.1, 1)),
	}))

	if (size <= 20) return <HintLineIcon {...props} />
	if (!active) return <HintIcon {...props} />

	const line = toneColor(props, 'line')
	return (
		<View style={{ width: size, height: size }}>
			<Svg
				width={size}
				height={size}
				viewBox="0 0 24 24"
				style={{ position: 'absolute' }}
			>
				<AnimatedCircle
					animatedProps={glow}
					cx={12}
					cy={9.5}
					r={9}
					fill={line}
				/>
			</Svg>
			<HintIcon {...props} />
			<Svg
				width={size}
				height={size}
				viewBox="0 0 24 24"
				style={{ position: 'absolute' }}
			>
				<AnimatedPath
					animatedProps={rays}
					d="M3.5 9H1.5M20.5 9H22.5M5 3.5L3.5 2M19 3.5L20.5 2"
					{...stroke}
					stroke={line}
				/>
			</Svg>
		</View>
	)
}

import { StyleSheet } from 'react-native'
import Animated, {
	type SharedValue,
	useAnimatedProps,
} from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)
export const PEACH = '#F29B7F'

export const sparkBoost = (size: number | string) =>
	Number(size) <= 24 ? 1.35 : 1

export type Spark = readonly [number, number, number, number, number, number]

function SparkDot({
	progress,
	spark,
	boost,
}: {
	progress: SharedValue<number>
	spark: Spark
	boost: number
}) {
	const [x, y, mx, my, r, at] = spark
	const props = useAnimatedProps(() => {
		const t = Math.min(Math.max((progress.get() - at) / (1 - at), 0), 1)
		const rise = 1 - (1 - t) ** 2
		return {
			cx: x + mx * rise,
			cy: y + my * rise,
			opacity: Math.sin(Math.PI * t),
		}
	})
	return <AnimatedCircle animatedProps={props} r={r * boost} fill={PEACH} />
}

export function Sparks({
	progress,
	sparks,
	size,
}: {
	progress: SharedValue<number>
	sparks: readonly Spark[]
	size: number
}) {
	return (
		<Svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			style={StyleSheet.absoluteFill}
		>
			{sparks.map((spark) => (
				<SparkDot
					key={spark.join()}
					progress={progress}
					spark={spark}
					boost={sparkBoost(size)}
				/>
			))}
		</Svg>
	)
}

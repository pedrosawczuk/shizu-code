import { type ComponentType, useEffect } from 'react'
import { View } from 'react-native'
import Animated, {
	Easing,
	interpolate,
	type SharedValue,
	useAnimatedProps,
	useAnimatedStyle,
	useReducedMotion,
	useSharedValue,
	withTiming,
} from 'react-native-reanimated'
import Svg, { Circle, Path, Rect } from 'react-native-svg'
import type { IconProps, Tone } from '../create-icon'
import * as Icons from '../index'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'
import { TOUCH } from './touch-data'

type Shape =
	| { type: 'path'; d: string; tone: string; paint?: string }
	| {
			type: 'circle'
			cx: number
			cy: number
			r: number
			tone: string
			paint?: string
	  }
	| {
			type: 'rect'
			x: number
			y: number
			width: number
			height: number
			rx: number
			tone: string
			paint?: string
	  }
interface Frame {
	t: number
	tx: number
	ty: number
	r: number
	sx: number
	sy: number
	o: number
}
interface Layer {
	shapes: Shape[]
	draw?: number
	frames?: Frame[]
	origin?: number[]
	px?: boolean
}
export interface TouchSpec {
	ms: number
	min: number
	full: Layer[]
	line: Layer[]
}
export type TouchName = keyof typeof TOUCH

const AnimatedPath = Animated.createAnimatedComponent(Path)

function draw(shape: Shape, props: IconProps) {
	const color = toneColor(props, shape.tone as Tone)
	const paint =
		shape.paint === 'fill' ? { fill: color } : { ...stroke, stroke: color }
	const key = JSON.stringify(shape)
	if (shape.type === 'circle')
		return (
			<Circle key={key} cx={shape.cx} cy={shape.cy} r={shape.r} {...paint} />
		)
	if (shape.type === 'rect')
		return (
			<Rect
				key={key}
				x={shape.x}
				y={shape.y}
				width={shape.width}
				height={shape.height}
				rx={shape.rx}
				{...paint}
			/>
		)
	return <Path key={key} d={shape.d} {...paint} />
}

function DrawnPath({
	layer,
	progress,
	props,
}: {
	layer: Layer
	progress: SharedValue<number>
	props: IconProps
}) {
	const length = layer.draw ?? 0
	const animated = useAnimatedProps(() => {
		const t = part(progress.get(), 0, 1)
		return { strokeDashoffset: length * (1 - t), opacity: t > 0 ? 1 : 0 }
	})
	return (
		<>
			{layer.shapes.map((s) =>
				s.type === 'path' ? (
					<AnimatedPath
						key={s.d}
						animatedProps={animated}
						d={s.d}
						{...stroke}
						stroke={toneColor(props, 'line')}
						strokeDasharray={[length, length + 2]}
					/>
				) : null,
			)}
		</>
	)
}

function LayerView({
	layer,
	progress,
	size,
	props,
}: {
	layer: Layer
	progress: SharedValue<number>
	size: number
	props: IconProps
}) {
	const { frames, origin = [12, 12], px } = layer
	const unit = size / 24
	const style = useAnimatedStyle(() => {
		if (!frames) return {}
		const p = part(progress.get(), 0, 1)
		const t = frames.map((f) => f.t)
		const at = (key: keyof Frame) =>
			interpolate(
				p,
				t,
				frames.map((f) => f[key]),
			)
		const move = px ? 1 : unit
		return {
			opacity: at('o'),
			transform: [
				{ translateX: at('tx') * move },
				{ translateY: at('ty') * move },
				{ rotate: `${at('r')}deg` },
				{ scaleX: at('sx') },
				{ scaleY: at('sy') },
			],
		}
	})
	const [ox = 12, oy = 12] = origin
	return (
		<Animated.View
			style={[
				{
					position: 'absolute',
					width: size,
					height: size,
					transformOrigin: [ox * unit, oy * unit, 0],
				},
				style,
			]}
		>
			<Svg width={size} height={size} viewBox="0 0 24 24">
				{layer.draw ? (
					<DrawnPath layer={layer} progress={progress} props={props} />
				) : (
					layer.shapes.map((s) => draw(s, props))
				)}
			</Svg>
		</Animated.View>
	)
}

const pascal = (name: string) =>
	name
		.split('-')
		.map((w) => w[0]?.toUpperCase() + w.slice(1))
		.join('')

export function TouchIcon({
	name,
	playKey,
	...props
}: EventProps & { name: TouchName }) {
	const size = Number(props.size ?? 24)
	const spec: TouchSpec = TOUCH[name]
	const { active, progress } = useOnce(playKey, spec.ms)
	const line = size <= 20
	const Static = (Icons as unknown as Record<string, ComponentType<IconProps>>)[
		`${pascal(name)}${line ? 'Line' : ''}Icon`
	]

	if (!Static) return null
	if (!active || size < spec.min) return <Static {...props} />

	return (
		<View
			style={{ width: size, height: size }}
			accessible={!!props.title}
			accessibilityRole={props.title ? 'image' : undefined}
			accessibilityLabel={props.title}
		>
			{(line ? spec.line : spec.full).map((layer) => (
				<LayerView
					key={JSON.stringify(layer.shapes)}
					layer={layer}
					progress={progress}
					size={size}
					props={props}
				/>
			))}
		</View>
	)
}

export function ExpandIcon({
	expanded,
	...props
}: IconProps & { expanded: boolean }) {
	const reduced = useReducedMotion()
	const size = Number(props.size ?? 24)
	const turn = useSharedValue(expanded ? 180 : 0)
	useEffect(() => {
		const to = expanded ? 180 : 0
		turn.set(
			reduced || size < 20
				? to
				: withTiming(to, {
						duration: 200,
						easing: Easing.bezier(0.23, 1, 0.32, 1),
					}),
		)
	}, [expanded, reduced, size, turn])
	const style = useAnimatedStyle(() => ({
		transform: [{ rotate: `${turn.get()}deg` }],
	}))
	const Static = size <= 20 ? Icons.ChevronDownLineIcon : Icons.ChevronDownIcon
	return (
		<Animated.View style={style}>
			<Static {...props} />
		</Animated.View>
	)
}

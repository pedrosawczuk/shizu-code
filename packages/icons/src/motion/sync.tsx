import { useId } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedProps } from 'react-native-reanimated'
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg'
import { SyncIcon } from '../icons/sync'
import { SyncLineIcon } from '../icons/sync-line'
import { type LoopProps, stroke, toneColor, useLoop } from './shared'

const AnimatedPath = Animated.createAnimatedComponent(Path)

const CLOUD =
	'M7 19C4.5 19 2.9 17.2 2.9 14.75C2.9 12.6 4.4 10.9 6.5 10.5C6.8 6.9 9.1 4.5 12 4.5C14.9 4.5 17.2 6.9 17.5 10.5C19.6 10.9 21.1 12.6 21.1 14.75C21.1 17.2 19.5 19 17 19Z'
const LIP =
	'M7 20.5C4.5 20.5 2.9 18.7 2.9 16.25C2.9 14.1 4.4 12.4 6.5 12C6.8 8.4 9.1 6 12 6C14.9 6 17.2 8.4 17.5 12C19.6 12.4 21.1 14.1 21.1 16.25C21.1 18.7 19.5 20.5 17 20.5Z'

const INNER =
	'M7 17.4C5.4 17.4 4.5 16.3 4.5 14.75C4.5 13.4 5.5 12.3 6.8 12.05L7.9 11.85L8 10.7C8.25 7.9 9.9 6.1 12 6.1C14.1 6.1 15.75 7.9 16 10.7L16.1 11.85L17.2 12.05C18.5 12.3 19.5 13.4 19.5 14.75C19.5 16.3 18.6 17.4 17 17.4Z'
const TRAVEL = 11

function arrow(dy: number) {
	'worklet'
	return `M12 ${16 + dy}V${9.25 + dy}M8.75 ${12.5 + dy}L12 ${9.25 + dy}L15.25 ${12.5 + dy}`
}

function ease(t: number) {
	'worklet'
	return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
}

export function AnimatedSyncIcon({ playing = true, ...props }: LoopProps) {
	const { size = 24 } = props
	const { active, progress } = useLoop(playing, 1200)
	const clip = useId()

	const leaving = useAnimatedProps(() => ({
		d: arrow(-TRAVEL * ease(progress.get())),
	}))
	const entering = useAnimatedProps(() => ({
		d: arrow(TRAVEL * (1 - ease(progress.get()))),
	}))

	const small = size <= 20
	if (!active)
		return small ? <SyncLineIcon {...props} /> : <SyncIcon {...props} />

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
				<Defs>
					<ClipPath id={clip}>
						<Path d={INNER} />
					</ClipPath>
				</Defs>
				{!small && <Path d={LIP} {...stroke} fill={edge} stroke={edge} />}
				<Path
					d={CLOUD}
					{...stroke}
					fill={small ? 'none' : body}
					stroke={line}
				/>
				<G clipPath={`url(#${clip})`}>
					<AnimatedPath animatedProps={leaving} {...stroke} stroke={line} />
					<AnimatedPath animatedProps={entering} {...stroke} stroke={line} />
				</G>
			</Svg>
		</View>
	)
}

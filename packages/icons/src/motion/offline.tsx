import Animated, { useAnimatedProps } from 'react-native-reanimated'
import { Path } from 'react-native-svg'
import { OfflineIcon } from '../icons/offline'
import { OfflineLineIcon } from '../icons/offline-line'
import { Frame } from './frame'
import { type EventProps, part, stroke, toneColor, useOnce } from './shared'

const AnimatedPath = Animated.createAnimatedComponent(Path)
const CLOUD =
	'M7 18C4.75 18 3 16.25 3 14C3 12 4.5 10.25 6.5 10C7 7 9.25 5 12 5C15 5 17.25 7.25 17.5 10C19.5 10.25 21 11.75 21 14C21 16.25 19.25 18 17 18Z'
const LIP =
	'M7 19.5C4.75 19.5 3 17.75 3 15.5C3 13.5 4.5 11.75 6.5 11.5C7 8.5 9.25 6.5 12 6.5C15 6.5 17.25 8.75 17.5 11.5C19.5 11.75 21 13.25 21 15.5C21 17.75 19.25 19.5 17 19.5Z'
const LENGTH = 22.99

export function AnimatedOfflineIcon({ playKey, ...props }: EventProps) {
	const { size = 24 } = props
	const { active, progress } = useOnce(playKey, 400)
	const slash = useAnimatedProps(() => {
		const t = part(progress.get(), 0, 1)
		return { strokeDashoffset: LENGTH * (1 - t), opacity: t > 0 ? 1 : 0 }
	})

	if (size <= 20) return <OfflineLineIcon {...props} />
	if (!active) return <OfflineIcon {...props} />

	const line = toneColor(props, 'line')
	const body = toneColor(props, 'body')
	const edge = toneColor(props, 'edge')
	return (
		<Frame size={size} title={props.title}>
			<Path d={LIP} {...stroke} fill={edge} stroke={edge} />
			<Path d={CLOUD} {...stroke} fill={body} stroke={line} />
			<AnimatedPath
				animatedProps={slash}
				d="M4 3.5L20 20"
				{...stroke}
				stroke={line}
				strokeDasharray={[LENGTH, LENGTH + 2]}
			/>
		</Frame>
	)
}

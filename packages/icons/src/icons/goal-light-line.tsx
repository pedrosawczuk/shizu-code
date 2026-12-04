import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const GoalLightLineIcon = createIcon('GoalLightLineIcon', (t) => (
	<>
		<Rect
			x="3.5"
			y="14"
			width="4"
			height="5.5"
			rx="1.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M10 19.5H14"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M16.5 19.5H20.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

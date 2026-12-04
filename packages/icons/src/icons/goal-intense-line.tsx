import { Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const GoalIntenseLineIcon = createIcon('GoalIntenseLineIcon', (t) => (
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
		<Rect
			x="10"
			y="9.5"
			width="4"
			height="10"
			rx="1.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Rect
			x="16.5"
			y="4.5"
			width="4"
			height="15"
			rx="1.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

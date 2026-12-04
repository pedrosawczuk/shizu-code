import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const GoalNormalLineIcon = createIcon('GoalNormalLineIcon', (t) => (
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

import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const AchievementLineIcon = createIcon('AchievementLineIcon', (t) => (
	<>
		<Path
			d="M7 3.5H17V9C17 11.75 14.75 14 12 14C9.25 14 7 11.75 7 9Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Rect
			x="8"
			y="17"
			width="8"
			height="2.5"
			rx="1"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M7 5.5H4C4 8.25 5.25 10 7.5 10.25M17 5.5H20C20 8.25 18.75 10 16.5 10.25M12 14V17"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

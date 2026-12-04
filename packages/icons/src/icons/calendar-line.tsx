import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const CalendarLineIcon = createIcon('CalendarLineIcon', (t) => (
	<>
		<Rect
			x="3.5"
			y="5"
			width="17"
			height="14.5"
			rx="2.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M3.5 10H20.5M8 3V7M16 3V7"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

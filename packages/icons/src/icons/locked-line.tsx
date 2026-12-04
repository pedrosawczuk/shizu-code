import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const LockedLineIcon = createIcon('LockedLineIcon', (t) => (
	<>
		<Rect
			x="4.5"
			y="10"
			width="15"
			height="9.5"
			rx="2.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M8 10V7.5C8 5 9.75 3.25 12 3.25C14.25 3.25 16 5 16 7.5V10"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M12 13.5V16"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const WrongLineIcon = createIcon('WrongLineIcon', (t) => (
	<>
		<Rect
			x="3.75"
			y="3"
			width="16.5"
			height="16.5"
			rx="5.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M9 8.25L15 14.25M15 8.25L9 14.25"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

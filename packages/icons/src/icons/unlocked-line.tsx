import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const UnlockedLineIcon = createIcon('UnlockedLineIcon', (t) => (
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
			d="M8 10L7.72 7.52C7.43 5.03 8.97 3.1 11.21 2.84C13.45 2.59 15.38 4.13 15.67 6.61L15.67 6.61"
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

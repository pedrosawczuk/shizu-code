import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const MailLineIcon = createIcon('MailLineIcon', (t) => (
	<>
		<Rect
			x="3"
			y="4.5"
			width="18"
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
			d="M4.5 7.5L12 13L19.5 7.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

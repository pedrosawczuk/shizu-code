import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const LogoutIcon = createIcon('LogoutIcon', (t) => (
	<>
		<Path
			d="M4 5H11Q12 5 12 6V20Q12 21 11 21H4Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M4 5H11Q12 5 12 6V20Q12 21 11 21H4Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M4 3.5H11Q12 3.5 12 4.5V18.5Q12 19.5 11 19.5H4Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M4 3.5H11Q12 3.5 12 4.5V18.5Q12 19.5 11 19.5H4Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M9 11.5H20M16.5 8L20 11.5L16.5 15"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const XpIcon = createIcon('XpIcon', (t) => (
	<>
		<Path
			d="M13 4.75L5 14H11L10.25 21L19 11.5H13Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M13 4.75L5 14H11L10.25 21L19 11.5H13Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M13 3.25L5 12.5H11L10.25 19.5L19 10H13Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M13 3.25L5 12.5H11L10.25 19.5L19 10H13Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

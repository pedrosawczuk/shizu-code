import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const ReportIcon = createIcon('ReportIcon', (t) => (
	<>
		<Path
			d="M5.5 5.5C9 4 12.5 8 19.5 6V14.5C12.5 16.5 9 12.5 5.5 14Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M5.5 5.5C9 4 12.5 8 19.5 6V14.5C12.5 16.5 9 12.5 5.5 14Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M5.5 4C9 2.5 12.5 6.5 19.5 4.5V13C12.5 15 9 11 5.5 12.5Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M5.5 4C9 2.5 12.5 6.5 19.5 4.5V13C12.5 15 9 11 5.5 12.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M5.5 3V20.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

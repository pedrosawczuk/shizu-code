import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const ReportLineIcon = createIcon('ReportLineIcon', (t) => (
	<>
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

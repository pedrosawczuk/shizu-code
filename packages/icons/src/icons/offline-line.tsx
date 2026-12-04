import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const OfflineLineIcon = createIcon('OfflineLineIcon', (t) => (
	<>
		<Path
			d="M7 18C4.75 18 3 16.25 3 14C3 12 4.5 10.25 6.5 10C7 7 9.25 5 12 5C15 5 17.25 7.25 17.5 10C19.5 10.25 21 11.75 21 14C21 16.25 19.25 18 17 18Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M4 3.5L20 20"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

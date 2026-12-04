import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const OfflineIcon = createIcon('OfflineIcon', (t) => (
	<>
		<Path
			d="M7 19.5C4.75 19.5 3 17.75 3 15.5C3 13.5 4.5 11.75 6.5 11.5C7 8.5 9.25 6.5 12 6.5C15 6.5 17.25 8.75 17.5 11.5C19.5 11.75 21 13.25 21 15.5C21 17.75 19.25 19.5 17 19.5Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M7 19.5C4.75 19.5 3 17.75 3 15.5C3 13.5 4.5 11.75 6.5 11.5C7 8.5 9.25 6.5 12 6.5C15 6.5 17.25 8.75 17.5 11.5C19.5 11.75 21 13.25 21 15.5C21 17.75 19.25 19.5 17 19.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M7 18C4.75 18 3 16.25 3 14C3 12 4.5 10.25 6.5 10C7 7 9.25 5 12 5C15 5 17.25 7.25 17.5 10C19.5 10.25 21 11.75 21 14C21 16.25 19.25 18 17 18Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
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

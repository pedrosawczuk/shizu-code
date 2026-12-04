import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const StreakPauseIcon = createIcon('StreakPauseIcon', (t) => (
	<>
		<Path
			d="M12 4.5C13 8.5 19 10 19 14.75C19 18.25 15.9 21 12 21C8.1 21 5 18.25 5 14.75C5 12.5 6.25 10.75 7.75 9.5C8 11.25 8.75 12.25 10 12.75C9.5 9.5 10.25 6.5 12 4.5Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 4.5C13 8.5 19 10 19 14.75C19 18.25 15.9 21 12 21C8.1 21 5 18.25 5 14.75C5 12.5 6.25 10.75 7.75 9.5C8 11.25 8.75 12.25 10 12.75C9.5 9.5 10.25 6.5 12 4.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 3C13 7 19 8.5 19 13.25C19 16.75 15.9 19.5 12 19.5C8.1 19.5 5 16.75 5 13.25C5 11 6.25 9.25 7.75 8C8 9.75 8.75 10.75 10 11.25C9.5 8 10.25 5 12 3Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M12 3C13 7 19 8.5 19 13.25C19 16.75 15.9 19.5 12 19.5C8.1 19.5 5 16.75 5 13.25C5 11 6.25 9.25 7.75 8C8 9.75 8.75 10.75 10 11.25C9.5 8 10.25 5 12 3Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M10.25 13.25V16.5M13.75 13.25V16.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

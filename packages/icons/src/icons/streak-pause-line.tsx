import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const StreakPauseLineIcon = createIcon('StreakPauseLineIcon', (t) => (
	<>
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

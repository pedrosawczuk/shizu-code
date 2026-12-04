import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const SolutionIcon = createIcon('SolutionIcon', (t) => (
	<>
		<Path
			d="M3.5 9H8C7 6.5 8.25 4.5 10.5 4.5C12.75 4.5 14 6.5 13 9H16.5V12.5C19 11.5 21 12.75 21 15C21 17.25 19 18.5 16.5 17.5V21H3.5Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M3.5 9H8C7 6.5 8.25 4.5 10.5 4.5C12.75 4.5 14 6.5 13 9H16.5V12.5C19 11.5 21 12.75 21 15C21 17.25 19 18.5 16.5 17.5V21H3.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M3.5 7.5H8C7 5 8.25 3 10.5 3C12.75 3 14 5 13 7.5H16.5V11C19 10 21 11.25 21 13.5C21 15.75 19 17 16.5 16V19.5H3.5Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M3.5 7.5H8C7 5 8.25 3 10.5 3C12.75 3 14 5 13 7.5H16.5V11C19 10 21 11.25 21 13.5C21 15.75 19 17 16.5 16V19.5H3.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

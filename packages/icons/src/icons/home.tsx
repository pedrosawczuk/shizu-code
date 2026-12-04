import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const HomeIcon = createIcon('HomeIcon', (t) => (
	<>
		<Path
			d="M4 11.5L12 5L20 11.5V19Q20 20.75 18.25 20.75H5.75Q4 20.75 4 19Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M4 11.5L12 5L20 11.5V19Q20 20.75 18.25 20.75H5.75Q4 20.75 4 19Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M4 10L12 3.5L20 10V17.5Q20 19.25 18.25 19.25H5.75Q4 19.25 4 17.5Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M4 10L12 3.5L20 10V17.5Q20 19.25 18.25 19.25H5.75Q4 19.25 4 17.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M10 19.25V15Q10 14 11 14H13Q14 14 14 15V19.25"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

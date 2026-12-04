import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const EyeIcon = createIcon('EyeIcon', (t) => (
	<>
		<Path
			d="M2.75 13C5 8.5 8.25 6.5 12 6.5C15.75 6.5 19 8.5 21.25 13C19 17.5 15.75 19.5 12 19.5C8.25 19.5 5 17.5 2.75 13Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M2.75 13C5 8.5 8.25 6.5 12 6.5C15.75 6.5 19 8.5 21.25 13C19 17.5 15.75 19.5 12 19.5C8.25 19.5 5 17.5 2.75 13Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M2.75 11.5C5 7 8.25 5 12 5C15.75 5 19 7 21.25 11.5C19 16 15.75 18 12 18C8.25 18 5 16 2.75 11.5Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M2.75 11.5C5 7 8.25 5 12 5C15.75 5 19 7 21.25 11.5C19 16 15.75 18 12 18C8.25 18 5 16 2.75 11.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Circle
			cx="12"
			cy="11.5"
			r="3"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

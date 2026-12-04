import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const ProfileIcon = createIcon('ProfileIcon', (t) => (
	<>
		<Circle
			cx="12"
			cy="8.75"
			r="3.75"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Circle
			cx="12"
			cy="8.75"
			r="3.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M4.5 20.75C4.5 17 7.8 15.25 12 15.25C16.2 15.25 19.5 17 19.5 20.75Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M4.5 20.75C4.5 17 7.8 15.25 12 15.25C16.2 15.25 19.5 17 19.5 20.75Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Circle
			cx="12"
			cy="7.25"
			r="3.75"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Circle
			cx="12"
			cy="7.25"
			r="3.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M4.5 19.25C4.5 15.5 7.8 13.75 12 13.75C16.2 13.75 19.5 15.5 19.5 19.25Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M4.5 19.25C4.5 15.5 7.8 13.75 12 13.75C16.2 13.75 19.5 15.5 19.5 19.25Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

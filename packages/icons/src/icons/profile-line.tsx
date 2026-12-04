import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const ProfileLineIcon = createIcon('ProfileLineIcon', (t) => (
	<>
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
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

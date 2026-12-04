import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const EyeLineIcon = createIcon('EyeLineIcon', (t) => (
	<>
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

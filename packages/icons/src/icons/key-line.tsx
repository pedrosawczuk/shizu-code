import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const KeyLineIcon = createIcon('KeyLineIcon', (t) => (
	<>
		<Circle
			cx="8"
			cy="14.5"
			r="4.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M11.25 11.25L19 3.5M18 4.5L21 7.5M14 8.5L17 11.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Circle
			cx="8"
			cy="14.5"
			r="1"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

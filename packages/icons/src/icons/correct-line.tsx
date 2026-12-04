import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const CorrectLineIcon = createIcon('CorrectLineIcon', (t) => (
	<>
		<Circle
			cx="12"
			cy="11.25"
			r="8.25"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M8 11.5L11 14.5L16.25 8.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

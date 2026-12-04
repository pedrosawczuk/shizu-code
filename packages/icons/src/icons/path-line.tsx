import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const PathLineIcon = createIcon('PathLineIcon', (t) => (
	<>
		<Circle
			cx="6"
			cy="16.75"
			r="2.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Circle
			cx="18"
			cy="5.75"
			r="2.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M8.75 16.75H15C19 16.75 19 11.25 15 11.25H9C5 11.25 5 5.75 9 5.75H15.25"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

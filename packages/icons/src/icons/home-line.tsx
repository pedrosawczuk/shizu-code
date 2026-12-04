import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const HomeLineIcon = createIcon('HomeLineIcon', (t) => (
	<>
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

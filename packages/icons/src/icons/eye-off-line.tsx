import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const EyeOffLineIcon = createIcon('EyeOffLineIcon', (t) => (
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
		<Path
			d="M4 3.5L20 19.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

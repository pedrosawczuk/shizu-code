import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const ChevronDownLineIcon = createIcon('ChevronDownLineIcon', (t) => (
	<>
		<Path
			d="M5.5 9.5L12 16L18.5 9.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

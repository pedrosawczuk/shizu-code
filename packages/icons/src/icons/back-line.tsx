import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const BackLineIcon = createIcon('BackLineIcon', (t) => (
	<>
		<Path
			d="M19.5 12H5M11 6L5 12L11 18"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

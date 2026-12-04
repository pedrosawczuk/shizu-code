import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const ChevronRightLineIcon = createIcon('ChevronRightLineIcon', (t) => (
	<>
		<Path
			d="M9.5 5.5L16 12L9.5 18.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

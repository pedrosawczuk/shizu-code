import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const CloseLineIcon = createIcon('CloseLineIcon', (t) => (
	<>
		<Path
			d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

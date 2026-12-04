import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const LogoutLineIcon = createIcon('LogoutLineIcon', (t) => (
	<>
		<Path
			d="M4 3.5H11Q12 3.5 12 4.5V18.5Q12 19.5 11 19.5H4Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M9 11.5H20M16.5 8L20 11.5L16.5 15"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

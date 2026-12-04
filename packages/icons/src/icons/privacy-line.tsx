import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const PrivacyLineIcon = createIcon('PrivacyLineIcon', (t) => (
	<>
		<Path
			d="M12 3L19.5 5.75V11C19.5 15.25 16.25 18.25 12 19.5C7.75 18.25 4.5 15.25 4.5 11V5.75Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M12 9V13.25"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

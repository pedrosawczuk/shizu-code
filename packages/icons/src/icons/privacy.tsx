import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const PrivacyIcon = createIcon('PrivacyIcon', (t) => (
	<>
		<Path
			d="M12 4.5L19.5 7.25V12.5C19.5 16.75 16.25 19.75 12 21C7.75 19.75 4.5 16.75 4.5 12.5V7.25Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 4.5L19.5 7.25V12.5C19.5 16.75 16.25 19.75 12 21C7.75 19.75 4.5 16.75 4.5 12.5V7.25Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 3L19.5 5.75V11C19.5 15.25 16.25 18.25 12 19.5C7.75 18.25 4.5 15.25 4.5 11V5.75Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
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

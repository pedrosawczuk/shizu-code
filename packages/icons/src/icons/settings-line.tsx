import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const SettingsLineIcon = createIcon('SettingsLineIcon', (t) => (
	<>
		<Path
			d="M9.97 3.10L14.03 3.10L13.92 5.15L14.96 5.57L16.33 4.05L19.20 6.92L17.68 8.29L18.10 9.33L20.15 9.22L20.15 13.28L18.10 13.17L17.68 14.21L19.20 15.58L16.33 18.45L14.96 16.93L13.92 17.35L14.03 19.40L9.97 19.40L10.08 17.35L9.04 16.93L7.67 18.45L4.80 15.58L6.32 14.21L5.90 13.17L3.85 13.28L3.85 9.22L5.90 9.33L6.32 8.29L4.80 6.92L7.67 4.05L9.04 5.57L10.08 5.15Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Circle
			cx="12"
			cy="11.25"
			r="2.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const LanguageIcon = createIcon('LanguageIcon', (t) => (
	<>
		<Circle
			cx="12"
			cy="12.75"
			r="8.25"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Circle
			cx="12"
			cy="12.75"
			r="8.25"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Circle
			cx="12"
			cy="11.25"
			r="8.25"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Circle
			cx="12"
			cy="11.25"
			r="8.25"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M3.75 11.25H20.25M12 3C8.5 6.5 8.5 16 12 19.5C15.5 16 15.5 6.5 12 3"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

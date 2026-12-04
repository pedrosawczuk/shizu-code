import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const CorrectIcon = createIcon('CorrectIcon', (t) => (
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
			d="M8 11.5L11 14.5L16.25 8.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

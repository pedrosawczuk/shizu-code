import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const TrashIcon = createIcon('TrashIcon', (t) => (
	<>
		<Path
			d="M6 8.5H18L17 19.5Q16.9 21 15.5 21H8.5Q7.1 21 7 19.5Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M6 8.5H18L17 19.5Q16.9 21 15.5 21H8.5Q7.1 21 7 19.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M6 7H18L17 18Q16.9 19.5 15.5 19.5H8.5Q7.1 19.5 7 18Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M6 7H18L17 18Q16.9 19.5 15.5 19.5H8.5Q7.1 19.5 7 18Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M4 7H20M9 7V4.5Q9 3.5 10 3.5H14Q15 3.5 15 4.5V7M10 10.5V16M14 10.5V16"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

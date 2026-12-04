import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const LessonIcon = createIcon('LessonIcon', (t) => (
	<>
		<Path
			d="M12 7.5C10 6 7 5.5 3.5 6V19C7 18.5 10 19 12 20.5C14 19 17 18.5 20.5 19V6C17 5.5 14 6 12 7.5Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 7.5C10 6 7 5.5 3.5 6V19C7 18.5 10 19 12 20.5C14 19 17 18.5 20.5 19V6C17 5.5 14 6 12 7.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 6C10 4.5 7 4 3.5 4.5V17.5C7 17 10 17.5 12 19C14 17.5 17 17 20.5 17.5V4.5C17 4 14 4.5 12 6Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M12 6C10 4.5 7 4 3.5 4.5V17.5C7 17 10 17.5 12 19C14 17.5 17 17 20.5 17.5V4.5C17 4 14 4.5 12 6Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M12 6V19"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

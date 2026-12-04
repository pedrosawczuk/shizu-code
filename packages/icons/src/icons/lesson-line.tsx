import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const LessonLineIcon = createIcon('LessonLineIcon', (t) => (
	<>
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

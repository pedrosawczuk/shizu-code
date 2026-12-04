import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const UndoLineIcon = createIcon('UndoLineIcon', (t) => (
	<>
		<Path
			d="M8.5 4.5L4 9L8.5 13.5M4 9H14C17.5 9 19.5 11.25 19.5 14.25C19.5 17.25 17.5 19.5 14 19.5H10"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

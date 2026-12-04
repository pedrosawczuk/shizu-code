import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const SyncLineIcon = createIcon('SyncLineIcon', (t) => (
	<>
		<Path
			d="M7 19C4.5 19 2.9 17.2 2.9 14.75C2.9 12.6 4.4 10.9 6.5 10.5C6.8 6.9 9.1 4.5 12 4.5C14.9 4.5 17.2 6.9 17.5 10.5C19.6 10.9 21.1 12.6 21.1 14.75C21.1 17.2 19.5 19 17 19Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M12 16V9.25M8.75 12.5L12 9.25L15.25 12.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

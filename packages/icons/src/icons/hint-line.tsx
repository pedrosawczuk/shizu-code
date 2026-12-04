import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const HintLineIcon = createIcon('HintLineIcon', (t) => (
	<>
		<Path
			d="M12 3C8.5 3 6 5.6 6 9C6 11 7 12.3 8.25 13.5C9 14.3 9.25 14.9 9.25 16H14.75C14.75 14.9 15 14.3 15.75 13.5C17 12.3 18 11 18 9C18 5.6 15.5 3 12 3Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M10 20.25H14"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const PlayLineIcon = createIcon('PlayLineIcon', (t) => (
	<>
		<Path
			d="M7 5.25Q7 3.25 8.75 4.25L18.5 10.25Q20 11.25 18.5 12.25L8.75 18.25Q7 19.25 7 17.25Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

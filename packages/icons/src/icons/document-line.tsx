import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const DocumentLineIcon = createIcon('DocumentLineIcon', (t) => (
	<>
		<Path
			d="M6 3H14L19 8V18Q19 19.5 17.5 19.5H6.5Q5 19.5 5 18V4Q5 3 6 3Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M14 3V8H19M8.5 12H15.5M8.5 15.5H13"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

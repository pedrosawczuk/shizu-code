import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const SolutionLineIcon = createIcon('SolutionLineIcon', (t) => (
	<>
		<Path
			d="M3.5 7.5H8C7 5 8.25 3 10.5 3C12.75 3 14 5 13 7.5H16.5V11C19 10 21 11.25 21 13.5C21 15.75 19 17 16.5 16V19.5H3.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

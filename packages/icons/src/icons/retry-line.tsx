import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const RetryLineIcon = createIcon('RetryLineIcon', (t) => (
	<>
		<Path
			d="M19 11.5C19 15.5 15.9 18.75 12 18.75C8.1 18.75 5 15.5 5 11.5C5 7.75 8.1 4.5 12 4.5C14.5 4.5 16.5 5.75 18.25 7.75M18.75 3.5V8.25H14"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

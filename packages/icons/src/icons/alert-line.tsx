import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const AlertLineIcon = createIcon('AlertLineIcon', (t) => (
	<>
		<Path
			d="M10.25 5Q12 2.5 13.75 5L20.5 16.75Q21.5 19.25 19.25 19.25H4.75Q2.5 19.25 3.5 16.75Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M12 8.75V12.75M12 15.75V16"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

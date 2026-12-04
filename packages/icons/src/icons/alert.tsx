import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const AlertIcon = createIcon('AlertIcon', (t) => (
	<>
		<Path
			d="M10.25 6.5Q12 4 13.75 6.5L20.5 18.25Q21.5 20.75 19.25 20.75H4.75Q2.5 20.75 3.5 18.25Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M10.25 6.5Q12 4 13.75 6.5L20.5 18.25Q21.5 20.75 19.25 20.75H4.75Q2.5 20.75 3.5 18.25Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M10.25 5Q12 2.5 13.75 5L20.5 16.75Q21.5 19.25 19.25 19.25H4.75Q2.5 19.25 3.5 16.75Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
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

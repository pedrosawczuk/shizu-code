import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const PlayIcon = createIcon('PlayIcon', (t) => (
	<>
		<Path
			d="M7 6.75Q7 4.75 8.75 5.75L18.5 11.75Q20 12.75 18.5 13.75L8.75 19.75Q7 20.75 7 18.75Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M7 6.75Q7 4.75 8.75 5.75L18.5 11.75Q20 12.75 18.5 13.75L8.75 19.75Q7 20.75 7 18.75Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M7 5.25Q7 3.25 8.75 4.25L18.5 10.25Q20 11.25 18.5 12.25L8.75 18.25Q7 19.25 7 17.25Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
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

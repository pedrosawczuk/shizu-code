import { Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const HintIcon = createIcon('HintIcon', (t) => (
	<>
		<Path
			d="M12 4.5C8.5 4.5 6 7.1 6 10.5C6 12.5 7 13.8 8.25 15C9 15.8 9.25 16.4 9.25 17.5H14.75C14.75 16.4 15 15.8 15.75 15C17 13.8 18 12.5 18 10.5C18 7.1 15.5 4.5 12 4.5Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 4.5C8.5 4.5 6 7.1 6 10.5C6 12.5 7 13.8 8.25 15C9 15.8 9.25 16.4 9.25 17.5H14.75C14.75 16.4 15 15.8 15.75 15C17 13.8 18 12.5 18 10.5C18 7.1 15.5 4.5 12 4.5Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M12 3C8.5 3 6 5.6 6 9C6 11 7 12.3 8.25 13.5C9 14.3 9.25 14.9 9.25 16H14.75C14.75 14.9 15 14.3 15.75 13.5C17 12.3 18 11 18 9C18 5.6 15.5 3 12 3Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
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

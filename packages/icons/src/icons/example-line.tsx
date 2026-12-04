import { Path, Rect } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const ExampleLineIcon = createIcon('ExampleLineIcon', (t) => (
	<>
		<Rect
			x="3.5"
			y="4"
			width="17"
			height="15.5"
			rx="2.5"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Path
			d="M7 8H12M10 11.75H17M7 15.5H13"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

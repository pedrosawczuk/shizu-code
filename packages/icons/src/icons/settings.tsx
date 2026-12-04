import { Circle, Path } from 'react-native-svg'
import { createIcon } from '../create-icon'

export const SettingsIcon = createIcon('SettingsIcon', (t) => (
	<>
		<Path
			d="M9.97 4.6L14.03 4.6L13.92 6.65L14.96 7.07L16.33 5.55L19.2 8.42L17.68 9.79L18.1 10.83L20.15 10.72L20.15 14.78L18.1 14.67L17.68 15.71L19.2 17.08L16.33 19.95L14.96 18.43L13.92 18.85L14.03 20.9L9.97 20.9L10.08 18.85L9.04 18.43L7.67 19.95L4.8 17.08L6.32 15.71L5.9 14.67L3.85 14.78L3.85 10.72L5.9 10.83L6.32 9.79L4.8 8.42L7.67 5.55L9.04 7.07L10.08 6.65Z"
			stroke="none"
			fill={t('edge').color}
			fillOpacity={t('edge').opacity}
		/>
		<Path
			d="M9.97 4.6L14.03 4.6L13.92 6.65L14.96 7.07L16.33 5.55L19.2 8.42L17.68 9.79L18.1 10.83L20.15 10.72L20.15 14.78L18.1 14.67L17.68 15.71L19.2 17.08L16.33 19.95L14.96 18.43L13.92 18.85L14.03 20.9L9.97 20.9L10.08 18.85L9.04 18.43L7.67 19.95L4.8 17.08L6.32 15.71L5.9 14.67L3.85 14.78L3.85 10.72L5.9 10.83L6.32 9.79L4.8 8.42L7.67 5.55L9.04 7.07L10.08 6.65Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('edge').color}
			strokeOpacity={t('edge').opacity}
		/>
		<Path
			d="M9.97 3.10L14.03 3.10L13.92 5.15L14.96 5.57L16.33 4.05L19.20 6.92L17.68 8.29L18.10 9.33L20.15 9.22L20.15 13.28L18.10 13.17L17.68 14.21L19.20 15.58L16.33 18.45L14.96 16.93L13.92 17.35L14.03 19.40L9.97 19.40L10.08 17.35L9.04 16.93L7.67 18.45L4.80 15.58L6.32 14.21L5.90 13.17L3.85 13.28L3.85 9.22L5.90 9.33L6.32 8.29L4.80 6.92L7.67 4.05L9.04 5.57L10.08 5.15Z"
			stroke="none"
			fill={t('body').color}
			fillOpacity={t('body').opacity}
		/>
		<Path
			d="M9.97 3.10L14.03 3.10L13.92 5.15L14.96 5.57L16.33 4.05L19.20 6.92L17.68 8.29L18.10 9.33L20.15 9.22L20.15 13.28L18.10 13.17L17.68 14.21L19.20 15.58L16.33 18.45L14.96 16.93L13.92 17.35L14.03 19.40L9.97 19.40L10.08 17.35L9.04 16.93L7.67 18.45L4.80 15.58L6.32 14.21L5.90 13.17L3.85 13.28L3.85 9.22L5.90 9.33L6.32 8.29L4.80 6.92L7.67 4.05L9.04 5.57L10.08 5.15Z"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
		<Circle
			cx="12"
			cy="11.25"
			r="2.75"
			fill="none"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			stroke={t('line').color}
			strokeOpacity={t('line').opacity}
		/>
	</>
))

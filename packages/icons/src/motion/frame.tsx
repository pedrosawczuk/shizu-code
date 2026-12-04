import type { ReactNode } from 'react'
import { View } from 'react-native'
import Svg from 'react-native-svg'

export function Frame({
	size,
	title,
	children,
}: {
	size: number | string
	title?: string
	children: ReactNode
}) {
	return (
		<View
			accessible={!!title}
			accessibilityRole={title ? 'image' : undefined}
			accessibilityLabel={title}
		>
			<Svg width={size} height={size} viewBox="0 0 24 24">
				{children}
			</Svg>
		</View>
	)
}

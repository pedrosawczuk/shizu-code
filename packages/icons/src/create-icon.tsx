import * as React from 'react'
import Svg, { type SvgProps } from 'react-native-svg'

export type Tone = 'line' | 'body' | 'edge'
export type IconColors = Partial<Record<Tone, string>>

export const palette = {
	light: {
		default: {
			line: '#3F4E9C',
			body: '#E7ECFE',
			edge: '#2A3356',
		},
		hover: {
			line: '#3F4E9C',
			body: '#E7ECFE',
			edge: '#2A3356',
		},
		active: {
			line: '#3F4E9C',
			body: '#E7ECFE',
			edge: '#2A3356',
		},
		disabled: {
			line: '#3F4E9C',
			body: '#E7ECFE',
			edge: '#2A3356',
		},
	},
	dark: {
		default: {
			line: '#CED9FE',
			body: '#394472',
			edge: '#778AD5',
		},
		hover: {
			line: '#CED9FE',
			body: '#394472',
			edge: '#778AD5',
		},
		active: {
			line: '#CED9FE',
			body: '#394472',
			edge: '#778AD5',
		},
		disabled: {
			line: '#CED9FE',
			body: '#394472',
			edge: '#778AD5',
		},
	},
} as const

const FALLBACK_OPACITY: Record<string, number> = {
	line: 1,
	body: 0.18,
	edge: 0.55,
}

export interface IconProps extends SvgProps {
	size?: number
	color?: string
	colors?: IconColors
	title?: string
}

export type Icon = React.ForwardRefExoticComponent<
	IconProps & React.RefAttributes<Svg>
>

type ToneResolver = (tone: Tone) => { color: string; opacity: number }

function renderIcon(
	render: (t: ToneResolver) => React.ReactNode,
	{ size = 24, color, colors, title, children, ...props }: IconProps,
	ref: React.ForwardedRef<Svg>,
) {
	const t: ToneResolver = (tone) => {
		const exact = colors?.[tone]
		if (exact) return { color: exact, opacity: 1 }
		if (color) return { color, opacity: FALLBACK_OPACITY[tone] ?? 1 }
		return { color: palette.light.default[tone], opacity: 1 }
	}
	const a11y = title
		? {
				accessible: true,
				accessibilityRole: 'image' as const,
				accessibilityLabel: title,
			}
		: {
				accessibilityElementsHidden: true,
				importantForAccessibility: 'no-hide-descendants' as const,
			}
	return (
		<Svg
			ref={ref}
			width={size}
			height={size}
			viewBox="0 0 24 24"
			{...a11y}
			{...props}
		>
			{render(t)}
			{children}
		</Svg>
	)
}

export function createIcon(
	displayName: string,
	render: (t: ToneResolver) => React.ReactNode,
): Icon {
	return Object.assign(
		React.forwardRef<Svg, IconProps>(renderIcon.bind(null, render)),
		{ displayName },
	)
}

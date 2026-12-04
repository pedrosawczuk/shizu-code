import {
	Body,
	Container,
	Head,
	Hr,
	Html,
	Preview,
	Section,
	Tailwind,
	Text,
} from '@react-email/components'
import type { ReactNode } from 'react'

type EmailLayoutProps = {
	preview: string
	children: ReactNode
}

export function EmailLayout({ preview, children }: EmailLayoutProps) {
	return (
		<Html>
			<Head />
			<Preview>{preview}</Preview>
			<Tailwind>
				<Body className="mx-auto my-0 bg-[#f4f4f5] px-4 py-10 font-sans text-[#09090b] antialiased">
					<Container className="mx-auto max-w-[520px] rounded-lg border border-solid border-[#e4e4e7] bg-[#ffffff] p-8">
						<Section className="mb-6">
							<Text className="m-0 text-sm font-semibold tracking-tight text-[#09090b]">
								ShizuCode
							</Text>
						</Section>

						{children}

						<Hr className="my-6 border-t border-solid border-[#e4e4e7]" />

						<Section>
							<Text className="m-0 text-xs leading-5 text-[#71717a]">
								ShizuCode
							</Text>
						</Section>
					</Container>
				</Body>
			</Tailwind>
		</Html>
	)
}

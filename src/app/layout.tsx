import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'DarijApp',
    description: 'Learn Moroccan Darija through immersion.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}

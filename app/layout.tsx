import type { Metadata } from 'next'
import './globals.css'

// This is where you set your site's metadata (SEO)
export const metadata: Metadata = {
    title: 'Som | Portfolio',
    description: 'UI Designer & Developer Portfolio - Clean interfaces, smooth interactions, and thoughtful details.',
}

// This layout wraps ALL pages in your app
// Think of it as the new index.html
export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    )
}

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import InventoryClientLayout from '@/components/InventoryClientLayout'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Etelios ERP - Inventory Module',
  description: 'Inventory Module',
}

export const dynamic = 'force-dynamic'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <InventoryClientLayout>{children}</InventoryClientLayout>
      </body>
    </html>
  )
}

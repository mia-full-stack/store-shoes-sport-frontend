

import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { CartProvider } from "@/hooks/use-cart"
import { AuthProvider } from "@/hooks/use-auth"
import Analytics from "@/components/analytics"
import "./globals.css"
import { Suspense } from "react"

export const metadata = {
  title: "SportShoes - Интернет-магазин спортивной обуви",
  description: "Большой выбор кроссовок от ведущих брендов. Nike, Adidas, Puma, New Balance и другие.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} flex flex-col min-h-screen`}>
        <Suspense fallback={<div>Loading...</div>}>
          <AuthProvider>
            <CartProvider>{children}</CartProvider>
          </AuthProvider>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}

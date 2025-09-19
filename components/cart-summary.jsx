"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Truck } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"

export function CartSummary({ items }) {
  const { getTotalPrice, getTotalItems } = useCart()

  const subtotal = getTotalPrice()
  const totalItems = getTotalItems()
  const shipping = subtotal >= 180 ? 0 : 35 // Free shipping over 180 euros
  const total = subtotal + shipping

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5" />
          Итого
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Товары ({totalItems} шт.)</span>
            <span>{subtotal.toLocaleString("de-DE")} €</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-1">
              <Truck className="h-3 w-3" />
              Доставка
            </span>
            <span>
              {shipping === 0 ? (
                <span className="text-green-600 font-medium">Бесплатно</span>
              ) : (
                `${shipping.toLocaleString("de-DE")} €`
              )}
            </span>
          </div>

          {subtotal < 180 && shipping > 0 && (
            <p className="text-xs text-muted-foreground">
              Добавьте товаров на {(180 - subtotal).toLocaleString("de-DE")} € для бесплатной доставки
            </p>
          )}
        </div>

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>К оплате</span>
          <span>{total.toLocaleString("de-DE")} €</span>
        </div>

        <div className="space-y-2">
          <Link href="/checkout" className="block">
            <Button size="lg" className="w-full">
              Оформить заказ
            </Button>
          </Link>

          <Link href="/" className="block">
            <Button variant="outline" size="lg" className="w-full bg-transparent">
              Продолжить покупки
            </Button>
          </Link>
        </div>

        <div className="text-xs text-muted-foreground space-y-1">
          <p>• Безопасная оплата</p>
          <p>• Гарантия возврата 30 дней</p>
          <p>• Доставка по всей Европе</p>
        </div>
      </CardContent>
    </Card>
  )
}

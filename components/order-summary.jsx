"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Loader2 } from "lucide-react"
import Image from "next/image"
import { useCart } from "@/hooks/use-cart"

export function OrderSummary({ items, loading, deliveryMethod = "dhl" }) {
  const { getTotalPrice, getTotalItems } = useCart()

  const subtotal = getTotalPrice()
  const totalItems = getTotalItems()

  const shipping = deliveryMethod === "pickup" ? 0 : subtotal >= 180 ? 0 : 35
  const total = subtotal + shipping

  const getDeliveryMethodName = (method) => {
    switch (method) {
      case "pickup":
        return "Самовывоз"
      case "dhl":
        return "Доставка DHL"
      default:
        return "Доставка DHL"
    }
  }

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5" />
          Ваш заказ
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Order Items */}
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {items.map((item) => (
            <div key={item._id} className="flex gap-3 p-2 border rounded-lg">
              <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
                <Image
                  src={item.product?.images[0] || "/placeholder.svg"}
                  alt={item.product?.name || "Product"}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm line-clamp-1">{item.product?.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-xs">
                    {item.size}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {item.color}
                  </Badge>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm text-muted-foreground">×{item.quantity}</span>
                  <span className="font-medium text-sm">
                    {((item.product?.price || 0) * item.quantity).toLocaleString("de-DE")} €
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Order Totals */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Товары ({totalItems} шт.)</span>
            <span>{subtotal.toLocaleString("de-DE")} €</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{getDeliveryMethodName(deliveryMethod)}</span>
            <span>
              {shipping === 0 ? (
                <span className="text-green-600 font-medium">Бесплатно</span>
              ) : (
                `${shipping.toLocaleString("de-DE")} €`
              )}
            </span>
          </div>

          {deliveryMethod === "dhl" && subtotal < 180 && shipping > 0 && (
            <p className="text-xs text-muted-foreground">
              Добавьте товаров на {(180 - subtotal).toLocaleString("de-DE")} € для бесплатной доставки
            </p>
          )}
        </div>

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>Итого к оплате</span>
          <span>{total.toLocaleString("de-DE")} €</span>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Оформляем заказ...
            </>
          ) : (
            "Подтвердить заказ"
          )}
        </Button>

        <div className="text-xs text-muted-foreground space-y-1">
          <p>• Нажимая "Подтвердить заказ", вы соглашаетесь с условиями</p>
          <p>• Ваши данные защищены и не передаются третьим лицам</p>
          <p>• Подтверждение заказа придет на указанный email</p>
        </div>
      </CardContent>
    </Card>
  )
}

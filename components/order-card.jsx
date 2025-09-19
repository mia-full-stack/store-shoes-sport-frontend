"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, Calendar, MapPin, CreditCard } from "lucide-react"
import Image from "next/image"

export function OrderCard({ order }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "shipped":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "В обработке"
      case "confirmed":
        return "Подтвержден"
      case "shipped":
        return "Отправлен"
      case "delivered":
        return "Доставлен"
      default:
        return "Неизвестно"
    }
  }

  const orderNumber = `SP-${order._id.slice(-8).toUpperCase()}`

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Заказ {orderNumber}
          </CardTitle>
          <Badge className={getStatusColor(order.status)}>{getStatusText(order.status)}</Badge>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {new Date(order.createdAt).toLocaleDateString("de-DE")}
          </div>
          <div className="flex items-center gap-1">
            <CreditCard className="h-4 w-4" />
            {order.total.toLocaleString("de-DE")} €
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Order Items */}
        <div className="space-y-2">
          <h4 className="font-medium">Товары:</h4>
          <div className="space-y-2">
            {order.items.slice(0, 3).map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-2 bg-muted/30 rounded">
                <div className="relative w-10 h-10 rounded overflow-hidden flex-shrink-0">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.brand} • Размер {item.size} • {item.color} • ×{item.quantity}
                  </p>
                </div>
                <p className="font-medium text-sm">{(item.price * item.quantity).toLocaleString("de-DE")} €</p>
              </div>
            ))}
            {order.items.length > 3 && (
              <p className="text-sm text-muted-foreground text-center">и еще {order.items.length - 3} товаров</p>
            )}
          </div>
        </div>

        {/* Shipping Address */}
        <div>
          <h4 className="font-medium mb-2 flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            Адрес доставки:
          </h4>
          <p className="text-sm text-muted-foreground">
            {order.shippingAddress.city}, {order.shippingAddress.address}
          </p>
          <p className="text-sm text-muted-foreground">
            {order.shippingAddress.firstName} {order.shippingAddress.lastName}
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="bg-transparent">
            Отследить заказ
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            Связаться с поддержкой
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

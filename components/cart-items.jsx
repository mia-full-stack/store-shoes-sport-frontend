"use client"

import { CartItemCard } from "@/components/cart-item-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CartItems({ items }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Товары в корзине</span>
          <span className="text-sm font-normal text-muted-foreground">
            {items.length} {items.length === 1 ? "товар" : "товаров"}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <CartItemCard key={item._id} item={item} />
        ))}
      </CardContent>
    </Card>
  )
}

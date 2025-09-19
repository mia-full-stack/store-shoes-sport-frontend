"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useFavorites } from "@/hooks/use-favorites"
import { useAuth } from "@/hooks/use-auth"
import { toast } from "sonner"

export function ProductDetails({ product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { toggleFavorite, isFavorite, loading: favoritesLoading } = useFavorites()
  const { user } = useAuth()

  const handleAddToCart = () => {
    addToCart(product._id, quantity, selectedSize, selectedColor)
  }

  const handleToggleFavorite = async () => {
    try {
      await toggleFavorite(product._id)
      const isNowFavorite = isFavorite(product._id)
      toast.success(isNowFavorite ? "Добавлено в избранное" : "Удалено из избранного")
    } catch (error) {
      toast.error("Ошибка при обновлении избранного")
      console.error("Error toggling favorite:", error)
    }
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const isProductFavorite = isFavorite(product._id)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
        <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">{product.name}</h1>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews} отзывов)</span>
          </div>

          {product.featured && <Badge className="bg-accent text-accent-foreground">Хит продаж</Badge>}
        </div>

        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl font-bold text-foreground">{product.price.toLocaleString("de-DE")} €</span>
          {product.originalPrice && (
            <>
              <span className="text-xl text-muted-foreground line-through">
                {product.originalPrice.toLocaleString("de-DE")} €
              </span>
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                -{discount}%
              </Badge>
            </>
          )}
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-3">Размер</h3>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSize === size ? "default" : "outline"}
                onClick={() => setSelectedSize(size)}
                className="w-12 h-12"
              >
                {size}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Цвет</h3>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <Button
                key={color}
                variant={selectedColor === color ? "default" : "outline"}
                onClick={() => setSelectedColor(color)}
                className="min-w-20"
              >
                {color}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Количество</h3>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="w-10 h-10 p-0"
            >
              -
            </Button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <Button variant="outline" onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 p-0">
              +
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Button size="lg" className="w-full" onClick={handleAddToCart} disabled={!product.inStock}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.inStock ? "Добавить в корзину" : "Нет в наличии"}
        </Button>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="lg"
            className={`flex-1 ${isProductFavorite ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100" : "bg-transparent"}`}
            onClick={handleToggleFavorite}
            disabled={favoritesLoading}
          >
            <Heart className={`h-4 w-4 mr-2 ${isProductFavorite ? "fill-red-500 text-red-500" : ""}`} />
            {isProductFavorite ? "В избранном" : "В избранное"}
          </Button>
          <Button variant="outline" size="lg" className="flex-1 bg-transparent">
            <Share2 className="h-4 w-4 mr-2" />
            Поделиться
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Truck className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">Бесплатная доставка</p>
              <p className="text-sm text-muted-foreground">При заказе от 50 €</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">Гарантия качества</p>
              <p className="text-sm text-muted-foreground">Официальная гарантия производителя</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <RotateCcw className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium">Возврат 30 дней</p>
              <p className="text-sm text-muted-foreground">Легкий возврат и обмен</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h3 className="font-semibold mb-3">Описание</h3>
        <p className="text-muted-foreground text-pretty">{product.description}</p>
      </div>
    </div>
  )
}

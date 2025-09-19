"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Star, ShoppingCart } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { cn } from "@/lib/utils"

export function ProductCard({ product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "")
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "")
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!selectedSize || !selectedColor) {
      console.log("[v0] Missing size or color selection")
      return
    }
    console.log("[v0] Adding to cart with:", { selectedSize, selectedColor })
    addToCart(product._id, 1, selectedSize, selectedColor)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Link href={`/products/${product._id}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
        <CardContent className="p-0">
          <div className="relative aspect-square overflow-hidden rounded-t-lg">
            <Image
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {discount > 0 && (
              <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">-{discount}%</Badge>
            )}
            {product.featured && <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">Хит</Badge>}
          </div>

          <div className="p-4">
            <div className="mb-2">
              <p className="text-sm text-muted-foreground">{product.brand}</p>
              <h3 className="font-semibold text-lg text-foreground line-clamp-2 text-balance">{product.name}</h3>
            </div>

            <div className="flex items-center gap-1 mb-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews})</span>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl font-bold text-foreground">{product.price.toLocaleString("ru-RU")} €</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {product.originalPrice.toLocaleString("ru-RU")} €
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Размер:</p>
                <div className="flex flex-wrap gap-1">
                  {(product.sizes || []).slice(0, 4).map((size) => (
                    <button
                      key={size}
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setSelectedSize(size)
                        console.log("[v0] Selected size:", size)
                      }}
                      className={cn(
                        "px-2 py-1 text-xs border rounded",
                        selectedSize === size
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary",
                      )}
                    >
                      {size}
                    </button>
                  ))}
                  {(product.sizes || []).length > 4 && (
                    <span className="px-2 py-1 text-xs text-muted-foreground">+{product.sizes.length - 4}</span>
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-1">Цвет:</p>
                <div className="flex gap-1">
                  {(product.colors || []).slice(0, 3).map((color) => (
                    <button
                      key={color}
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setSelectedColor(color)
                        console.log("[v0] Selected color:", color)
                      }}
                      className={cn(
                        "px-2 py-1 text-xs border rounded",
                        selectedColor === color
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary",
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            onClick={handleAddToCart}
            className="w-full"
            disabled={!product.inStock || !selectedSize || !selectedColor}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {!product.inStock
              ? "Нет в наличии"
              : !selectedSize || !selectedColor
                ? "Выберите размер и цвет"
                : "В корзину"}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}

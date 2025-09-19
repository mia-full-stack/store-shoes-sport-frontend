"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useFavorites } from "@/hooks/use-favorites"
import { useCart } from "@/hooks/use-cart"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()
  const { addToCart } = useCart()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFavoriteProducts = async () => {
      if (favorites.length === 0) {
        setLoading(false)
        return
      }

      try {
        // Fetch product details for each favorite
        const productPromises = favorites.map(async (favorite) => {
          const response = await fetch(`/api/products/${favorite.productId}`)
          if (response.ok) {
            return await response.json()
          }
          return null
        })

        const productResults = await Promise.all(productPromises)
        const validProducts = productResults.filter((product) => product !== null)
        setProducts(validProducts)
      } catch (error) {
        console.error("Error fetching favorite products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFavoriteProducts()
  }, [favorites])

  const handleAddToCart = (product) => {
    addToCart(
      product._id,
      1, // quantity
      product.sizes[0], // default size
      product.colors[0], // default color
    )
  }

  if (loading) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Загрузка избранного...</p>
            </div>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Избранное</h1>
          <p className="text-muted-foreground">
            {products.length > 0
              ? `У вас ${products.length} товар${products.length === 1 ? "" : products.length < 5 ? "а" : "ов"} в избранном`
              : "Ваш список избранного пуст"}
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Список избранного пуст</h2>
            <p className="text-muted-foreground mb-6">Добавляйте товары в избранное, чтобы не потерять их</p>
            <Link href="/">
              <Button>Перейти к покупкам</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product._id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative">
                    <Link href={`/products/${product._id}`}>
                      <div className="aspect-square relative overflow-hidden rounded-t-lg">
                        <Image
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                      onClick={() => removeFavorite(product._id)}
                    >
                      <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                    </Button>
                    {product.featured && <Badge className="absolute top-2 left-2 bg-orange-500">Хит продаж</Badge>}
                  </div>

                  <div className="p-4">
                    <div className="mb-2">
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                      <Link href={`/products/${product._id}`}>
                        <h3 className="font-semibold hover:text-primary transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                      </Link>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm ml-1">{product.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">({product.reviews} отзывов)</span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">{product.price} €</span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <>
                            <span className="text-sm text-muted-foreground line-through">
                              {product.originalPrice} €
                            </span>
                            <Badge variant="destructive" className="text-xs">
                              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>

                    <Button className="w-full" onClick={() => handleAddToCart(product)} disabled={!product.inStock}>
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {product.inStock ? "В корзину" : "Нет в наличии"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

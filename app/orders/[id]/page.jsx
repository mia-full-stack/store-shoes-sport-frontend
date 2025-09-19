"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Package, MapPin, Calendar, CreditCard, ExternalLink, ShoppingBag } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function OrderDetailsPage() {
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    fetchOrderDetails(params.id, token)
  }, [params.id])

  const fetchOrderDetails = async (orderId, token) => {
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Не удалось загрузить детали заказа")
      }

      const orderData = await response.json()
      setOrder(orderData)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "В обработке":
        return "bg-yellow-100 text-yellow-800"
      case "Отправлен":
        return "bg-blue-100 text-blue-800"
      case "Доставлен":
        return "bg-green-100 text-green-800"
      case "Отменен":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Загрузка заказа...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 container mx-auto px-4 py-8">
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <div className="mt-4">
            <Button onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Назад
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <div className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Назад
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Заказ #{order?.orderNumber}</h1>
                <p className="text-muted-foreground">
                  {new Date(order?.createdAt).toLocaleDateString("ru-RU", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge className={getStatusColor(order?.status)}>{order?.status}</Badge>
              <Button onClick={() => router.push("/")}>
                <ShoppingBag className="h-4 w-4 mr-2" />
                Продолжить покупки
              </Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Товары в заказе
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order?.items?.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <Link
                          href={`/products/${item.productId || item._id}`}
                          className="font-medium hover:text-primary flex items-center gap-1"
                        >
                          {item.name}
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          Размер: {item.size} | Количество: {item.quantity}
                        </p>
                        <p className="text-sm text-muted-foreground">Цена за единицу: {item.price}€</p>
                      </div>
                      <p className="font-semibold">{(item.price * item.quantity).toFixed(2)}€</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Сумма заказа
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {order?.subtotal && (
                      <div className="flex justify-between">
                        <span>Товары:</span>
                        <span>{order.subtotal}€</span>
                      </div>
                    )}
                    {order?.shipping !== undefined && (
                      <div className="flex justify-between">
                        <span>Доставка:</span>
                        <span>{order.shipping === 0 ? "Бесплатно" : `${order.shipping}€`}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Итого:</span>
                      <span>{order?.total}€</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Адрес доставки
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    <p className="font-medium">{order?.shippingAddress?.name}</p>
                    <p>{order?.shippingAddress?.street}</p>
                    <p>
                      {order?.shippingAddress?.city}, {order?.shippingAddress?.postalCode}
                    </p>
                    <p>{order?.shippingAddress?.country}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Order Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Статус заказа
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Текущий статус:</span>
                      <Badge className={getStatusColor(order?.status)}>{order?.status}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>Заказ создан: {new Date(order?.createdAt).toLocaleDateString("ru-RU")}</p>
                      {order?.status === "Отправлен" && (
                        <p className="text-blue-600">Ожидаемая доставка: 3-5 рабочих дней</p>
                      )}
                      {order?.status === "Доставлен" && <p className="text-green-600">Заказ успешно доставлен</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

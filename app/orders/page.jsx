"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { OrderCard } from "@/components/order-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Package, Mail } from "lucide-react"
import Link from "next/link"
import { fetchUserOrders, fetchUserOrdersByEmail } from "@/lib/api"

export default function OrdersPage() {
  const searchParams = useSearchParams()
  const emailParam = searchParams.get("email")

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [guestEmail, setGuestEmail] = useState(emailParam || "")
  const [isGuestMode, setIsGuestMode] = useState(!!emailParam)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
        setIsGuestMode(false)
        loadUserOrders()
      } catch (error) {
        console.error("Error parsing user data:", error)
        loadGuestOrders()
      }
    } else if (emailParam) {
      setIsGuestMode(true)
      loadGuestOrdersByEmail(emailParam)
    } else {
      setIsGuestMode(true)
      setLoading(false)
    }
  }, [emailParam])

  const loadUserOrders = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await fetchUserOrders()
      setOrders(response.orders || [])
    } catch (error) {
      console.error("Failed to load orders:", error)
      setError("Не удалось загрузить заказы. Попробуйте позже.")
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const loadGuestOrders = () => {
    const guestUserData = localStorage.getItem("guestUser")
    if (guestUserData) {
      try {
        const guestUser = JSON.parse(guestUserData)
        setGuestEmail(guestUser.email)
        loadGuestOrdersByEmail(guestUser.email)
      } catch (error) {
        console.error("Error parsing guest user data:", error)
        setLoading(false)
      }
    } else {
      setLoading(false)
    }
  }

  const loadGuestOrdersByEmail = async (email) => {
    try {
      setLoading(true)
      setError("")
      const response = await fetchUserOrdersByEmail(email)
      setOrders(response.orders || [])
    } catch (error) {
      console.error("Failed to load guest orders:", error)
      setError("Не удалось загрузить заказы. Проверьте правильность email.")
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const handleGuestEmailSubmit = (e) => {
    e.preventDefault()
    if (guestEmail.trim()) {
      loadGuestOrdersByEmail(guestEmail.trim())
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              На главную
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">{isGuestMode ? "Отслеживание заказов" : "Мои заказы"}</h1>
        </div>

        {isGuestMode && !emailParam && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Найти заказы по email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGuestEmailSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="guestEmail">Email адрес</Label>
                  <Input
                    id="guestEmail"
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="Введите email, указанный при заказе"
                    required
                  />
                </div>
                <Button type="submit" disabled={loading}>
                  {loading ? "Поиск..." : "Найти заказы"}
                </Button>
              </form>
              <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Введите email адрес, который вы указали при оформлении заказа, чтобы увидеть все ваши заказы.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
            {error.includes("войти в систему") && (
              <Link href="/login" className="mt-2 inline-block">
                <Button size="sm">Войти в систему</Button>
              </Link>
            )}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : orders.length === 0 && !error ? (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              {isGuestMode ? "Заказы не найдены" : "У вас пока нет заказов"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {isGuestMode
                ? "Проверьте правильность email адреса или оформите первый заказ"
                : "Оформите первый заказ и он появится здесь"}
            </p>
            <Link href="/">
              <Button size="lg">Начать покупки</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {isGuestMode && guestEmail && orders.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-blue-800">
                  Показаны заказы для email: <strong>{guestEmail}</strong>
                </p>
                <div className="mt-2">
                  <Link href="/profile?createAccount=true">
                    <Button size="sm" variant="outline">
                      Создать аккаунт для удобного отслеживания
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

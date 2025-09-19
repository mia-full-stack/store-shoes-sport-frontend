"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Package, Truck, Mail, ArrowRight, User } from "lucide-react"
import Link from "next/link"

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const orderId = searchParams.get("orderId")
  const orderNumber = searchParams.get("orderNumber")
  const [guestUser, setGuestUser] = useState(null)
  const [showProfilePrompt, setShowProfilePrompt] = useState(false)

  useEffect(() => {
    const guestUserData = localStorage.getItem("guestUser")
    const existingUser = localStorage.getItem("user")

    if (guestUserData && !existingUser) {
      try {
        const parsedGuestUser = JSON.parse(guestUserData)
        setGuestUser(parsedGuestUser)
        setShowProfilePrompt(true)
      } catch (error) {
        console.error("Error parsing guest user data:", error)
      }
    }
  }, [])

  const handleCreateProfile = () => {
    if (guestUser) {
      localStorage.setItem("pendingGuestUser", JSON.stringify(guestUser))
      router.push("/profile?createAccount=true")
    }
  }

  const handleViewOrders = () => {
    if (guestUser && !localStorage.getItem("user")) {
      router.push(`/orders?email=${encodeURIComponent(guestUser.email)}`)
    } else {
      router.push("/orders")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Заказ успешно оформлен!</h1>
            <p className="text-lg text-muted-foreground">
              Спасибо за покупку в SportShoes. Ваш заказ принят в обработку.
            </p>
          </div>

          {showProfilePrompt && guestUser && (
            <Card className="mb-6 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <User className="h-5 w-5" />
                  Создайте профиль для отслеживания заказов
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Создайте личный кабинет, чтобы легко отслеживать этот и будущие заказы, получать персональные скидки и
                  сохранить адрес доставки.
                </p>
                <div className="flex gap-3">
                  <Button onClick={handleCreateProfile} size="sm">
                    Создать профиль
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowProfilePrompt(false)}>
                    Позже
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Детали заказа
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Номер заказа:</span>
                <span className="font-mono font-semibold">
                  {orderNumber || `SP-${orderId?.slice(-8).toUpperCase()}`}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Дата заказа:</span>
                <span>{new Date().toLocaleDateString("ru-RU")}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Статус:</span>
                <span className="text-green-600 font-medium">Принят в обработку</span>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Что дальше?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Подтверждение по email</h3>
                  <p className="text-sm text-muted-foreground">
                    Мы отправили подтверждение заказа на указанный email адрес
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Сборка заказа</h3>
                  <p className="text-sm text-muted-foreground">
                    Ваш заказ будет собран и подготовлен к отправке в течение 1-2 рабочих дней
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Truck className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Доставка</h3>
                  <p className="text-sm text-muted-foreground">Курьер свяжется с вами для уточнения времени доставки</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/" className="flex-1">
              <Button variant="outline" size="lg" className="w-full bg-transparent">
                Продолжить покупки
              </Button>
            </Link>
            <Button size="lg" className="flex-1" onClick={handleViewOrders}>
              Мои заказы
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          <div className="mt-8 p-4 bg-muted/30 rounded-lg">
            <h3 className="font-medium mb-2">Нужна помощь?</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Если у вас есть вопросы по заказу, свяжитесь с нашей службой поддержки:
            </p>
            <div className="flex flex-col sm:flex-row gap-2 text-sm">
              <span>📞 +49 (800) 123-45-67</span>
              <span>📧 support@sportshoes.ru</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { User, MapPin, Package, Settings, LogOut, Eye, EyeOff, ShoppingBag, ExternalLink, UserPlus } from "lucide-react"
import { fetchUserOrders, registerUser } from "@/lib/api"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ProfilePage() {
  const searchParams = useSearchParams()
  const createAccount = searchParams.get("createAccount")

  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showCreateAccount, setShowCreateAccount] = useState(!!createAccount)
  const [pendingGuestUser, setPendingGuestUser] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    currentPassword: "",
    newPassword: "",
    shippingAddress: {
      street: "",
      city: "",
      postalCode: "",
      country: "",
    },
  })
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const pendingGuest = localStorage.getItem("pendingGuestUser")

    if (pendingGuest && !token) {
      try {
        const guestData = JSON.parse(pendingGuest)
        setPendingGuestUser(guestData)
        setFormData((prev) => ({
          ...prev,
          name: guestData.name || "",
          email: guestData.email || "",
        }))
        setShowCreateAccount(true)
        setLoading(false)
      } catch (error) {
        console.error("Error parsing pending guest user:", error)
      }
    } else if (!token) {
      router.push("/login")
      return
    } else {
      fetchUserData(token)
      loadUserOrders(token)
    }
  }, [])

  const fetchUserData = async (token) => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Не удалось загрузить данные пользователя")
      }

      const userData = await response.json()
      setUser(userData)
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        password: "",
        currentPassword: "",
        newPassword: "",
        shippingAddress: userData.shippingAddress || {
          street: "",
          city: "",
          postalCode: "",
          country: "",
        },
      })
    } catch (error) {
      setError(error.message)
      if (error.message.includes("токен")) {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        router.push("/login")
      }
    } finally {
      setLoading(false)
    }
  }

  const loadUserOrders = async (token) => {
    try {
      console.log("[v0] Loading user orders...")
      const ordersData = await fetchUserOrders()
      console.log("[v0] Orders data received:", ordersData)
      setOrders(ordersData.orders || [])
    } catch (error) {
      console.error("[v0] Error fetching orders:", error)
      setOrders([])
    }
  }

  const handleCreateAccount = async (e) => {
    e.preventDefault()
    setUpdating(true)
    setError("")
    setSuccess("")

    try {
      const result = await registerUser(formData.email, formData.password, formData.name)

      if (result.token) {
        localStorage.setItem("token", result.token)
        localStorage.setItem("user", JSON.stringify(result.user))
        localStorage.removeItem("pendingGuestUser")
        localStorage.removeItem("guestUser")

        setSuccess("Аккаунт успешно создан! Теперь вы можете отслеживать все свои заказы.")
        setUser(result.user)
        setShowCreateAccount(false)

        loadUserOrders(result.token)
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setUpdating(false)
    }
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setUpdating(true)
    setError("")
    setSuccess("")

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5000/api/auth/update-profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          shippingAddress: formData.shippingAddress,
        }),
      })

      if (!response.ok) {
        throw new Error("Не удалось обновить профиль")
      }

      setSuccess("Профиль успешно обновлен")
      fetchUserData(token)
    } catch (error) {
      setError(error.message)
    } finally {
      setUpdating(false)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setUpdating(true)
    setError("")
    setSuccess("")

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5000/api/auth/change-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }),
      })

      if (!response.ok) {
        throw new Error("Не удалось изменить пароль")
      }

      setSuccess("Пароль успешно изменен")
      setFormData({ ...formData, currentPassword: "", newPassword: "" })
    } catch (error) {
      setError(error.message)
    } finally {
      setUpdating(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Загрузка профиля...</p>
        </div>
      </div>
    )
  }

  if (showCreateAccount && pendingGuestUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />

        <div className="flex-1 py-8">
          <div className="container mx-auto px-4 max-w-md">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5" />
                  Создать аккаунт
                </CardTitle>
                <CardDescription>
                  Создайте аккаунт для отслеживания заказов и получения персональных предложений
                </CardDescription>
              </CardHeader>
              <CardContent>
                {error && (
                  <Alert variant="destructive" className="mb-4">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {success && (
                  <Alert className="mb-4">
                    <AlertDescription>{success}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleCreateAccount} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Имя</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={formData.email} disabled className="bg-muted" />
                    <p className="text-xs text-muted-foreground mt-1">Используется email из вашего заказа</p>
                  </div>

                  <div>
                    <Label htmlFor="password">Пароль</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      minLength={6}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={updating}>
                    {updating ? "Создание аккаунта..." : "Создать аккаунт"}
                  </Button>
                </form>

                <div className="mt-4 text-center">
                  <Button variant="ghost" onClick={() => router.push("/orders")}>
                    Пропустить и перейти к заказам
                  </Button>
                </div>
              </CardContent>
            </Card>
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
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-lg">{user?.name?.charAt(0)?.toUpperCase() || "U"}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">Добро пожаловать, {user?.name}!</h1>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Выйти
            </Button>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="mb-6">
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="orders">
                <Package className="h-4 w-4 mr-2" />
                Мои заказы
              </TabsTrigger>
              <TabsTrigger value="profile">
                <User className="h-4 w-4 mr-2" />
                Профиль
              </TabsTrigger>
              <TabsTrigger value="settings">
                <Settings className="h-4 w-4 mr-2" />
                Настройки
              </TabsTrigger>
            </TabsList>

            <TabsContent value="orders">
              <Card>
                <CardHeader>
                  <CardTitle>История заказов</CardTitle>
                  <CardDescription>Просмотрите все ваши заказы и их статусы</CardDescription>
                </CardHeader>
                <CardContent>
                  {orders.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">У вас пока нет заказов</p>
                      <Button className="mt-4" onClick={() => router.push("/")}>
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Продолжить покупки
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-end mb-4">
                        <Button variant="outline" onClick={() => router.push("/")}>
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Продолжить покупки
                        </Button>
                      </div>

                      {orders.map((order) => (
                        <div key={order._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <Link href={`/orders/${order._id}`} className="font-semibold hover:text-primary">
                                Заказ #{order.orderNumber}
                              </Link>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                              </p>
                            </div>
                            <div className="text-right">
                              <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                              <p className="text-lg font-bold mt-1">{order.total}€</p>
                            </div>
                          </div>
                          <Separator className="my-2" />
                          <div className="space-y-2">
                            {order.items.map((item, index) => (
                              <div key={index} className="flex items-center space-x-3">
                                <img
                                  src={item.image || "/placeholder.svg"}
                                  alt={item.name}
                                  className="w-12 h-12 object-cover rounded"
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
                                </div>
                                <p className="font-semibold">{item.price}€</p>
                              </div>
                            ))}
                          </div>
                          {(order.subtotal || order.shipping) && (
                            <>
                              <Separator className="my-2" />
                              <div className="space-y-1 text-sm">
                                {order.subtotal && (
                                  <div className="flex justify-between">
                                    <span>Товары:</span>
                                    <span>{order.subtotal}€</span>
                                  </div>
                                )}
                                {order.shipping !== undefined && (
                                  <div className="flex justify-between">
                                    <span>Доставка:</span>
                                    <span>{order.shipping === 0 ? "Бесплатно" : `${order.shipping}€`}</span>
                                  </div>
                                )}
                                <div className="flex justify-between font-semibold border-t pt-1">
                                  <span>Итого:</span>
                                  <span>{order.total}€</span>
                                </div>
                              </div>
                            </>
                          )}
                          <div className="mt-3 pt-3 border-t">
                            <Link href={`/orders/${order._id}`}>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                Подробнее
                              </Button>
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Личная информация</CardTitle>
                    <CardDescription>Обновите свои личные данные</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Имя</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ваше имя"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" value={formData.email} disabled className="bg-muted" />
                        <p className="text-xs text-muted-foreground">Email нельзя изменить</p>
                      </div>
                      <Button type="submit" disabled={updating}>
                        {updating ? "Сохранение..." : "Сохранить изменения"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Адрес доставки</CardTitle>
                    <CardDescription>Укажите адрес для доставки заказов</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="street">Улица и дом</Label>
                        <Input
                          id="street"
                          value={formData.shippingAddress.street}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              shippingAddress: { ...formData.shippingAddress, street: e.target.value },
                            })
                          }
                          placeholder="ул. Примерная, д. 123"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">Город</Label>
                          <Input
                            id="city"
                            value={formData.shippingAddress.city}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                shippingAddress: { ...formData.shippingAddress, city: e.target.value },
                              })
                            }
                            placeholder="Москва"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="postalCode">Индекс</Label>
                          <Input
                            id="postalCode"
                            value={formData.shippingAddress.postalCode}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                shippingAddress: { ...formData.shippingAddress, postalCode: e.target.value },
                              })
                            }
                            placeholder="123456"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Страна</Label>
                        <Input
                          id="country"
                          value={formData.shippingAddress.country}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              shippingAddress: { ...formData.shippingAddress, country: e.target.value },
                            })
                          }
                          placeholder="Россия"
                        />
                      </div>
                      <Button type="submit" disabled={updating}>
                        <MapPin className="h-4 w-4 mr-2" />
                        {updating ? "Сохранение..." : "Сохранить адрес"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Изменить пароль</CardTitle>
                  <CardDescription>Обновите пароль для безопасности аккаунта</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Текущий пароль</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showPassword ? "text" : "password"}
                          value={formData.currentPassword}
                          onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                          placeholder="Введите текущий пароль"
                          className="pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">Новый пароль</Label>
                      <Input
                        id="newPassword"
                        type={showPassword ? "text" : "password"}
                        value={formData.newPassword}
                        onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                        placeholder="Введите новый пароль"
                      />
                    </div>
                    <Button type="submit" disabled={updating}>
                      {updating ? "Изменение..." : "Изменить пароль"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  )
}

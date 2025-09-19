"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { CheckoutForm } from "@/components/checkout-form"
import { OrderSummary } from "@/components/order-summary"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"
import { createOrder } from "@/lib/api"

export default function CheckoutPage() {
  const router = useRouter()
  const { cartItems, getTotalPrice, loadCart, sessionId } = useCart()
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState(null)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "card",
    deliveryMethod: "dhl", // Added default delivery method
    country: "Германия", // Added default country
  })

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)

        // Pre-fill form with user data
        const nameParts = parsedUser.name ? parsedUser.name.split(" ") : []
        setFormData((prev) => ({
          ...prev,
          firstName: nameParts[0] || "",
          lastName: nameParts.slice(1).join(" ") || "",
          email: parsedUser.email || "",
          address: parsedUser.shippingAddress?.street || "",
          city: parsedUser.shippingAddress?.city || "",
          postalCode: parsedUser.shippingAddress?.postalCode || "",
          country: parsedUser.shippingAddress?.country || "Германия",
        }))
      } catch (error) {
        console.error("Error parsing user data:", error)
      }
    }
  }, [])

  const handleFormChange = (data) => {
    setFormData(data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (cartItems.length === 0 || !sessionId) {
      return
    }

    setLoading(true)

    try {
      const subtotal = getTotalPrice()
      const shipping = formData.deliveryMethod === "pickup" ? 0 : subtotal >= 180 ? 0 : 35
      const total = subtotal + shipping

      const orderItems = cartItems.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        brand: item.product.brand,
        price: item.product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        image: item.product.images[0],
      }))

      const shippingAddress = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country || "Германия", // Added country field
      }

      const userEmail = user?.email || formData.email
      const userFullName = user?.name || `${formData.firstName} ${formData.lastName}`

      const result = await createOrder(
        sessionId,
        orderItems,
        total,
        shippingAddress,
        formData.paymentMethod,
        userEmail,
        userFullName,
        { subtotal, shipping, deliveryMethod: formData.deliveryMethod },
      )

      if (result.success) {
        if (result.user && !user) {
          localStorage.setItem("guestUser", JSON.stringify(result.user))
        }

        await loadCart()
        router.push(`/order-success?orderId=${result.orderId}&orderNumber=${result.orderNumber}`)
      }
    } catch (error) {
      console.error("Checkout error:", error)
      alert("Произошла ошибка при оформлении заказа. Попробуйте еще раз.")
    } finally {
      setLoading(false)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Корзина пуста</h2>
            <p className="text-muted-foreground mb-6">Добавьте товары в корзину для оформления заказа</p>
            <Link href="/">
              <Button>Перейти к покупкам</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Назад в корзину
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Оформление заказа</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <CheckoutForm formData={formData} onChange={handleFormChange} />
            </div>
            <div className="lg:col-span-1">
              <OrderSummary items={cartItems} loading={loading} deliveryMethod={formData.deliveryMethod} />
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}

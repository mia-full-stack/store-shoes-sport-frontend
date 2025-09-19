"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, Truck, MapPin, User, Package } from "lucide-react"

export function CheckoutForm({ formData, onChange }) {
  const handleInputChange = (field, value) => {
    onChange({
      ...formData,
      [field]: value,
    })
  }

  return (
    <div className="space-y-6">
      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Личные данные
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">Имя *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Фамилия *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              required
            />
            <p className="text-sm text-muted-foreground mt-1">На этот email будет отправлено подтверждение заказа</p>
          </div>

          <div>
            <Label htmlFor="phone">Телефон *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+7 (999) 999-99-99"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              required
            />
          </div>

          <div className="flex items-center space-x-2 p-4 bg-muted/50 rounded-lg">
            <Checkbox
              id="createAccount"
              checked={formData.createAccount || false}
              onCheckedChange={(checked) => handleInputChange("createAccount", checked)}
            />
            <div className="grid gap-1.5 leading-none">
              <Label
                htmlFor="createAccount"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Создать личный кабинет
              </Label>
              <p className="text-xs text-muted-foreground">Получите доступ к истории заказов и персональным скидкам</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shipping Address */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Адрес доставки
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="address">Адрес *</Label>
            <Input
              id="address"
              placeholder="Улица, дом, квартира"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="city">Город *</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="postalCode">Почтовый индекс *</Label>
              <Input
                id="postalCode"
                placeholder="123456"
                value={formData.postalCode}
                onChange={(e) => handleInputChange("postalCode", e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="country">Страна *</Label>
            <Input
              id="country"
              value={formData.country || "Россия"}
              onChange={(e) => handleInputChange("country", e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Delivery Method */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Способ доставки
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={formData.deliveryMethod || "dhl"}
            onValueChange={(value) => handleInputChange("deliveryMethod", value)}
          >
            <div className="space-y-3">
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="pickup" id="pickup" />
                <Label htmlFor="pickup" className="flex items-center justify-between w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Package className="h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Самовывоз</p>
                      <p className="text-sm text-muted-foreground">Забрать в магазине</p>
                    </div>
                  </div>
                  <p className="font-medium text-green-600">Бесплатно</p>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="dhl" id="dhl" />
                <Label htmlFor="dhl" className="flex items-center justify-between w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Truck className="h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Доставка DHL</p>
                      <p className="text-sm text-muted-foreground">3-5 рабочих дней</p>
                    </div>
                  </div>
                  <p className="font-medium">35€</p>
                </Label>
              </div>
            </div>
          </RadioGroup>

          {formData.deliveryMethod === "dhl" && (
            <p className="text-sm text-muted-foreground mt-3">Бесплатная доставка при заказе от 180€</p>
          )}

          {formData.deliveryMethod === "pickup" && (
            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium mb-1">Адрес магазина:</p>
              <p className="text-sm text-muted-foreground">ул. Спортивная, 15, Москва, 123456</p>
              <p className="text-sm text-muted-foreground">Режим работы: Пн-Вс 10:00-22:00</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Способ оплаты
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={formData.paymentMethod}
            onValueChange={(value) => handleInputChange("paymentMethod", value)}
          >
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <RadioGroupItem value="card" id="card" />
              <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer">
                <CreditCard className="h-4 w-4" />
                Банковская карта
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <RadioGroupItem value="cash" id="cash" />
              <Label htmlFor="cash" className="cursor-pointer">
                Наличными при получении
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  )
}

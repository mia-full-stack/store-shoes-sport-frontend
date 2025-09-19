// "use client"

// import { useState, useEffect } from "react"
// import Link from "next/link"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Badge } from "@/components/ui/badge"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { Search, ShoppingCart, User, Menu, Package, Settings, LogOut, Heart } from "lucide-react"
// import { useCart } from "@/hooks/use-cart"
// import { useAuth } from "@/hooks/use-auth"


// function Header({ onSearch }) {
//   const [searchQuery, setSearchQuery] = useState("")
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   // const [user, setUser] = useState(null)
//     const { user, logout } = useAuth()
//   const { cartItems } = useCart()
//   const router = useRouter()


//     useEffect(() => {
//     // Check if user is logged in
//     const token = localStorage.getItem("token")
//     const userData = localStorage.getItem("user")


//     if (token && userData) {
//       try {
//         const parsedUser = JSON.parse(userData)
//         if (!parsedUser.name && (parsedUser.given_name || parsedUser.family_name)) {
//           parsedUser.name = `${parsedUser.given_name || ""} ${parsedUser.family_name || ""}`.trim()
//         }
//         setUser(parsedUser)
//       } catch (error) {
//         console.error("Error parsing user data:", error)
//         localStorage.removeItem("token")
//         localStorage.removeItem("user")
//       }
//     }
//   }, [])

//   const handleSearch = (e) => {
//     e.preventDefault()
//     onSearch(searchQuery)
//   }

//   const handleLogout = () => {
//     localStorage.removeItem("token")
//     localStorage.removeItem("user")
//     setUser(null)
//     router.push("/")
//   }

//   const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0)

//   return (
//     <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <Link href="/" className="flex items-center space-x-2">
//             <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
//               <span className="text-secondary-foreground font-bold text-sm">S</span>
//             </div>
//             <span className="font-bold text-xl hidden sm:block">SportShoes</span>
//           </Link>


//           {/* Search Bar */}
//           <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4 hidden md:block">
//             <div className="relative">
//               <Input
//                 type="text"
//                 placeholder="Поиск кроссовок..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 bg-primary-foreground text-foreground"
//               />
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             </div>
//           </form>

//           {/* Navbar */}

//           <nav className="flex items-center space-x-4">
//             <Link href="/category" className="text-sm font-medium hover:underline">Категории</Link>
//             <Link href="/products/:[id]" className="text-sm font-medium hover:underline">Товары</Link>
//             <Link href="/delivery" className="text-sm font-medium hover:underline">Доставка</Link>
//             <Link href="/about" className="text-sm font-medium hover:underline">О нас</Link>
//             <Link href="/contacts" className="text-sm font-medium hover:underline">Контакты</Link>
//             {/* <Link href="/profile" className="text-sm font-medium hover:underline">Профиль</Link> */}
//           </nav>

//           {/* Navigation */}
//           <nav className="flex items-center space-x-2 md:space-x-4">
//             {user ? (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button variant="ghost" size="sm" className="hidden md:flex items-center space-x-2">
//                     <Avatar className="h-6 w-6">
//                       <AvatarImage src={user.avatar || "/placeholder.svg"} />
//                       <AvatarFallback className="text-xs">{user.name?.charAt(0)?.toUpperCase() || "U"}</AvatarFallback>
//                     </Avatar>
//                     <span className="max-w-20 truncate">{user.name}</span>
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="end" className="w-56">
//                   <DropdownMenuItem onClick={() => router.push("/profile")}>
//                     <User className="h-4 w-4 mr-2" />
//                     Профиль
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onClick={() => router.push("/orders")}>
//                     <Package className="h-4 w-4 mr-2" />
//                     Мои заказы
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onClick={() => router.push("/favorites")}>
//                     <Heart className="h-4 w-4 mr-2" />
//                     Избранное
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onClick={() => router.push("/profile?tab=settings")}>
//                     <Settings className="h-4 w-4 mr-2" />
//                     Настройки
//                   </DropdownMenuItem>
//                   <DropdownMenuSeparator />
//                   <DropdownMenuItem onClick={handleLogout}>
//                     <LogOut className="h-4 w-4 mr-2" />
//                     Выйти
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             ) : (
//               <Link href="/login">
//                 <Button variant="ghost" size="sm" className="hidden md:flex">
//                   <User className="h-4 w-4 mr-2" />
//                   Войти
//                 </Button>
//               </Link>
//             )}

//             <Link href="/cart">
//               <Button variant="ghost" size="sm" className="relative p-2 md:px-3">
//                 <ShoppingCart className="h-4 w-4" />
//                 {cartItemsCount > 0 && (
//                   <Badge
//                     variant="secondary"
//                     className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-xs"
//                   >
//                     {cartItemsCount}
//                   </Badge>
//                 )}
//               </Button>
//             </Link>

//             <Button variant="ghost" size="sm" className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//               <Menu className="h-4 w-4" />
//             </Button>
//           </nav>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t border-primary-foreground/20">
//             <form onSubmit={handleSearch} className="mb-4">
//               <div className="relative">
//                 <Input
//                   type="text"
//                   placeholder="Поиск кроссовок..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="w-full pl-10 bg-primary-foreground text-foreground"
//                 />
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//               </div>
//             </form>
//             {user ? (
//               <div className="space-y-2">
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="w-full justify-start"
//                   onClick={() => router.push("/profile")}
//                 >
//                   <User className="h-4 w-4 mr-2" />
//                   Профиль
//                 </Button>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="w-full justify-start"
//                   onClick={() => router.push("/orders")}
//                 >
//                   <Package className="h-4 w-4 mr-2" />
//                   Мои заказы
//                 </Button>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="w-full justify-start"
//                   onClick={() => router.push("/favorites")}
//                 >
//                   <Heart className="h-4 w-4 mr-2" />
//                   Избранное
//                 </Button>
//                 <Button variant="ghost" size="sm" className="w-full justify-start" onClick={handleLogout}>
//                   <LogOut className="h-4 w-4 mr-2" />
//                   Выйти
//                 </Button>
//               </div>
//             ) : (
//               <Link href="/login">
//                 <Button variant="ghost" size="sm" className="w-full justify-start">
//                   <User className="h-4 w-4 mr-2" />
//                   Войти
//                 </Button>
//               </Link>
//             )}
//           </div>
//         )}
//       </div>
//     </header>
//   )
// }

// export default Header
// export { Header }
"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, ShoppingCart, User, Menu, Package, Settings, LogOut, Heart } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useAuth } from "@/hooks/use-auth"

function Header({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchExpanded, setIsSearchExpanded] = useState(false)
  const [user, setUser] = useState(null)
  const { user: authUser, logout } = useAuth()
  const { cartItems } = useCart()
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData)
        if (!parsedUser.name && (parsedUser.given_name || parsedUser.family_name)) {
          parsedUser.name = `${parsedUser.given_name || ""} ${parsedUser.family_name || ""}`.trim()
        }
        setUser(parsedUser)
      } catch (error) {
        console.error("Error parsing user data:", error)
        localStorage.removeItem("token")
        localStorage.removeItem("user")
      }
    }
  }, [])

  const currentUser = user || authUser

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch(searchQuery)
    setIsSearchExpanded(false)
  }

  const handleLogout = async () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
    await logout()
    router.push("/")
  }

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-secondary-foreground font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-xl block sm:hidden lg:block">SportShoes</span>
          </Link>

          {/* Navbar */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/category" className="text-sm font-medium hover:underline">
              Категории
            </Link>
            <Link href="/products" className="text-sm font-medium hover:underline">
              Товары
            </Link>
            <Link href="/delivery" className="text-sm font-medium hover:underline">
              Доставка
            </Link>
            <Link href="/about" className="text-sm font-medium hover:underline">
              О нас
            </Link>
            <Link href="/contacts" className="text-sm font-medium hover:underline">
              Контакты
            </Link>
          </nav>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4 hidden lg:block">
            <div className="relative">
              <Input
                type="text"
                placeholder="Поиск кроссовок..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 bg-primary-foreground text-foreground"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </form>

          {/* Tablet Search - Expandable */}
          <div className="hidden md:flex lg:hidden items-center">
            {isSearchExpanded ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <div className="relative mr-2">
                  <Input
                    type="text"
                    placeholder="Поиск кроссовок..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 pl-10 bg-primary-foreground text-foreground"
                    autoFocus
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSearchExpanded(false)}
                  className="p-2"
                >
                  ✕
                </Button>
              </form>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setIsSearchExpanded(true)} className="p-2">
                <Search className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-2 md:space-x-4">
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden md:flex items-center space-x-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={currentUser.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {currentUser.name?.charAt(0)?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="max-w-20 truncate">{currentUser.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => router.push("/profile")}>
                    <User className="h-4 w-4 mr-2" />
                    Профиль
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/orders")}>
                    <Package className="h-4 w-4 mr-2" />
                    Мои заказы
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/favorites")}>
                    <Heart className="h-4 w-4 mr-2" />
                    Избранное
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/profile?tab=settings")}>
                    <Settings className="h-4 w-4 mr-2" />
                    Настройки
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Выйти
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="ghost" size="sm" className="hidden md:flex">
                  <User className="h-4 w-4 mr-2" />
                  Войти
                </Button>
              </Link>
            )}

            <Link href="/cart">
              <Button variant="ghost" size="sm" className="relative p-2 md:px-3">
                <ShoppingCart className="h-4 w-4" />
                {cartItemsCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-xs"
                  >
                    {cartItemsCount}
                  </Badge>
                )}
              </Button>
            </Link>

            <Button variant="ghost" size="sm" className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-4 w-4" />
            </Button>
          </nav>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary-foreground/20">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Поиск кроссовок..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 bg-primary-foreground text-foreground"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </form>

            {/* Navigation Links */}
            <div className="space-y-2 mb-4">
              <Link href="/category" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Категории
                </Button>
              </Link>
              <Link href="/products" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Товары
                </Button>
              </Link>
              <Link href="/delivery" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Доставка
                </Button>
              </Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  О нас
                </Button>
              </Link>
              <Link href="/contacts" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Контакты
                </Button>
              </Link>
            </div>

            {/* Cart */}
            <div className="mb-4">
              <Link href="/cart" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Корзина {cartItemsCount > 0 && `(${cartItemsCount})`}
                </Button>
              </Link>
            </div>

            {/* User Menu */}
            {currentUser ? (
              <div className="space-y-2 border-t border-primary-foreground/20 pt-4">
                <div className="flex items-center space-x-2 px-3 py-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={currentUser.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-xs">
                      {currentUser.name?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{currentUser.name}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => {
                    router.push("/profile")
                    setIsMenuOpen(false)
                  }}
                >
                  <User className="h-4 w-4 mr-2" />
                  Профиль
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => {
                    router.push("/orders")
                    setIsMenuOpen(false)
                  }}
                >
                  <Package className="h-4 w-4 mr-2" />
                  Мои заказы
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => {
                    router.push("/favorites")
                    setIsMenuOpen(false)
                  }}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Избранное
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => {
                    handleLogout()
                    setIsMenuOpen(false)
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Выйти
                </Button>
              </div>
            ) : (
              <div className="border-t border-primary-foreground/20 pt-4">
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Войти
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
export { Header }

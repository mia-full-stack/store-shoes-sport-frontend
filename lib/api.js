const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

const getAuthHeaders = () => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchProducts(params = {}) {
  const searchParams = new URLSearchParams(params)
  const response = await fetch(`${API_BASE_URL}/api/products?${searchParams}`)

  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }

  return response.json()
}

export async function fetchProduct(id) {
  const response = await fetch(`${API_BASE_URL}/api/products/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch product")
  }

  return response.json()
}

export async function fetchCart(sessionId) {
  const response = await fetch(`${API_BASE_URL}/api/cart/${sessionId}`)

  if (!response.ok) {
    throw new Error("Failed to fetch cart")
  }

  return response.json()
}

export async function addToCart(sessionId, productId, quantity, size, color) {
  const response = await fetch(`${API_BASE_URL}/api/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sessionId,
      productId,
      quantity,
      size,
      color,
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to add to cart")
  }

  return response.json()
}

export async function updateCartItem(itemId, quantity) {
  const response = await fetch(`${API_BASE_URL}/api/cart/${itemId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      quantity,
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to update cart item")
  }

  return response.json()
}

export async function removeFromCart(itemId) {
  const response = await fetch(`${API_BASE_URL}/api/cart/${itemId}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to remove from cart")
  }

  return response.json()
}

export async function createOrder(
  sessionId,
  items,
  total,
  shippingAddress,
  paymentMethod,
  userEmail,
  userFullName,
  orderDetails,
) {
  console.log("[v0] Creating order with data:", {
    sessionId,
    items,
    total,
    shippingAddress,
    paymentMethod,
    userEmail,
    userFullName,
    orderDetails,
  })

  const requestBody = {
    sessionId,
    items,
    total,
    shippingAddress,
    paymentMethod,
    userEmail,
    userFullName,
    orderDetails,
  }

  console.log("[v0] Request body:", JSON.stringify(requestBody, null, 2))
  console.log("[v0] API URL:", `${API_BASE_URL}/api/orders`)

  try {
    // Test if server is reachable first
    console.log("[v0] Testing server connection...")
    const healthResponse = await fetch(`${API_BASE_URL}/health`)
    console.log("[v0] Health check status:", healthResponse.status)

    if (!healthResponse.ok) {
      throw new Error(`Server health check failed: ${healthResponse.status}`)
    }

    console.log("[v0] Server is reachable, proceeding with order creation...")

    const response = await fetch(`${API_BASE_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    })

    console.log("[v0] Order API response status:", response.status)
    console.log("[v0] Response headers:", Object.fromEntries(response.headers.entries()))

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] Order API error response:", errorText)
      throw new Error(`Failed to create order: ${response.status} ${errorText}`)
    }

    const result = await response.json()
    console.log("[v0] Order created successfully:", result)
    return result
  } catch (error) {
    console.error("[v0] Network error creating order:", error)
    console.error("[v0] Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    })

    if (error.message.includes("Failed to fetch")) {
      throw new Error("Не удается подключиться к серверу. Убедитесь, что backend сервер запущен на порту 5000.")
    }
    throw error
  }
}

export async function fetchOrders(sessionId) {
  const response = await fetch(`${API_BASE_URL}/api/orders/${sessionId}`)

  if (!response.ok) {
    throw new Error("Failed to fetch orders")
  }

  return response.json()
}

export async function fetchUserOrders() {
  console.log("[v0] fetchUserOrders called")

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
  console.log("[v0] Token exists:", !!token)

  if (!token) {
    console.error("[v0] No authentication token found")
    throw new Error("Authentication required")
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/orders/user/me`, {
      headers: {
        ...getAuthHeaders(),
      },
    })

    console.log("[v0] Response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] API Error:", errorText)

      if (response.status === 401) {
        throw new Error("Authentication required")
      } else if (response.status === 404) {
        throw new Error("User not found")
      } else if (response.status === 400) {
        throw new Error("Invalid request")
      } else {
        throw new Error("Failed to fetch user orders")
      }
    }

    const data = await response.json()
    console.log("[v0] API Response:", data)
    return data
  } catch (fetchError) {
    console.error("[v0] Network error:", fetchError)
    throw fetchError
  }
}

export async function searchProducts(query) {
  const response = await fetch(`${API_BASE_URL}/api/search?q=${encodeURIComponent(query)}`)

  if (!response.ok) {
    throw new Error("Failed to search products")
  }

  return response.json()
}

export async function fetchCategories() {
  const response = await fetch(`${API_BASE_URL}/api/categories`)

  if (!response.ok) {
    throw new Error("Failed to fetch categories")
  }

  return response.json()
}

export async function loginUser(email, password) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to login")
  }

  return response.json()
}

export async function registerUser(email, password, name) {
  console.log("[v0] registerUser called with:", { email, name, passwordLength: password?.length })

  try {
    const requestBody = { email, password, name }
    console.log("[v0] Sending registration request to:", `${API_BASE_URL}/api/auth/register`)
    console.log("[v0] Request body:", { email, name, passwordProvided: !!password })

    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    })

    console.log("[v0] Registration response status:", response.status)
    console.log("[v0] Response headers:", Object.fromEntries(response.headers.entries()))

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] Registration error response:", errorText)

      let errorData
      try {
        errorData = JSON.parse(errorText)
      } catch (parseError) {
        console.error("[v0] Failed to parse error response as JSON:", parseError)
        throw new Error(`Registration failed: ${response.status} ${errorText}`)
      }

      console.error("[v0] Parsed error data:", errorData)
      throw new Error(errorData.error || "Failed to register")
    }

    const result = await response.json()
    console.log("[v0] Registration successful:", {
      hasToken: !!result.token,
      user: result.user,
      message: result.message,
    })

    return result
  } catch (error) {
    console.error("[v0] Registration error:", error)
    console.error("[v0] Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    })

    if (error.message.includes("Failed to fetch")) {
      throw new Error("Не удается подключиться к серверу. Проверьте подключение к интернету.")
    }

    throw error
  }
}

export async function fetchCurrentUser() {
  const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
    headers: {
      ...getAuthHeaders(),
    },
  })

  if (!response.ok) {
    if (response.status === 401) {
      return null
    }
    throw new Error("Failed to fetch user")
  }

  return response.json()
}

export async function updateUserProfile(profileData) {
  const response = await fetch(`${API_BASE_URL}/api/auth/update-profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(profileData),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to update profile")
  }

  return response.json()
}

export async function changePassword(currentPassword, newPassword) {
  const response = await fetch(`${API_BASE_URL}/api/auth/change-password`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify({
      currentPassword,
      newPassword,
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to change password")
  }

  return response.json()
}

export async function logoutUser() {
  const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
    method: "POST",
    headers: {
      ...getAuthHeaders(),
    },
  })

  if (!response.ok) {
    throw new Error("Failed to logout")
  }

  return response.json()
}

export async function fetchUserFavorites(userId) {
  const response = await fetch(`${API_BASE_URL}/api/favorites/${userId}`, {
    headers: {
      ...getAuthHeaders(),
    },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch favorites")
  }

  return response.json()
}

export async function addToFavorites(userId, productId) {
  const response = await fetch(`${API_BASE_URL}/api/favorites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify({
      userId,
      productId,
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to add to favorites")
  }

  return response.json()
}

export async function removeFromFavorites(userId, productId) {
  const response = await fetch(`${API_BASE_URL}/api/favorites/${userId}/${productId}`, {
    method: "DELETE",
    headers: {
      ...getAuthHeaders(),
    },
  })

  if (!response.ok) {
    throw new Error("Failed to remove from favorites")
  }

  return response.json()
}

export async function checkIsFavorite(userId, productId) {
  const response = await fetch(`${API_BASE_URL}/api/favorites/${userId}/${productId}`, {
    headers: {
      ...getAuthHeaders(),
    },
  })

  if (!response.ok) {
    throw new Error("Failed to check favorite status")
  }

  return response.json()
}



// Legacy functions for backward compatibility
export async function fetchUserProfile(sessionId) {
  const response = await fetch(`${API_BASE_URL}/api/users/profile/${sessionId}`)

  if (!response.ok) {
    if (response.status === 404) {
      return { user: null }
    }
    throw new Error("Failed to fetch user profile")
  }

  return response.json()
}

export async function fetchUserOrdersByEmail(email) {
  const response = await fetch(`${API_BASE_URL}/api/orders/user/${encodeURIComponent(email)}`)

  if (!response.ok) {
    throw new Error("Failed to fetch user orders")
  }

  return response.json()
}

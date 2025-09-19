"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function AuthCallback() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [currentUrl, setCurrentUrl] = useState<string | null>(null) // ✅ сюда сохраним ссылку

  useEffect(() => {
    console.log("[v0] Auth callback component mounted")
    console.log("[v0] Window location:", window.location.href)
    console.log("[v0] Search params:", window.location.search)

    
    // Устанавливаем currentUrl только на клиенте
    setCurrentUrl(window.location.href)

    const urlParams = new URLSearchParams(window.location.search)
    const token = urlParams.get("token")
    const error = urlParams.get("error")

    console.log("[v0] Auth callback page loaded successfully")
    console.log("[v0] Current URL:", window.location.href)
    console.log("[v0] Token received:", token ? "Yes" : "No")
    console.log("[v0] Error received:", error || "None")

    if (error) {
      console.error("Authentication error:", error)
      router.push("/login?error=" + error)
      return
    }

    if (token) {
      // Store token in localStorage
      localStorage.setItem("token", token)
      console.log("[v0] Token stored, redirecting to profile")
      router.push("/profile")
    } else {
      console.log("[v0] No token received, redirecting to login")
      router.push("/login")
    }

    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Завершение входа...</p>
          <p className="text-xs text-gray-400 mt-2">Debug: Processing callback...</p>
          <p className="text-xs text-gray-400 mt-1">
            URL: {currentUrl ?? "Loading..."}
          </p>
        </div>
      </div>
    )
  }

  return null
}

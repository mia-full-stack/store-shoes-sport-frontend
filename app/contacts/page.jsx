"use client"

import { useState, useEffect } from "react"
import { fetchCategories } from "@/lib/api"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function CategoriesPage() {
  const [categories, setCategories] = useState({ categories: [], brands: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      const data = await fetchCategories()
      setCategories(data)
    } catch (error) {
      console.error("[v0] Failed to load categories:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-foreground mb-2">Как с нами связаться</h1>
            <p className="text-muted-foreground mb-8">Здесь будут отображаться наши контакты.</p>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">


              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

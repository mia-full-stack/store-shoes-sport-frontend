"use client"

import { useState, useEffect } from "react"
import { fetchProducts, fetchCategories } from "@/lib/api"

import { ProductGrid } from "@/components/product-grid"
import { FilterSidebar } from "@/components/filter-sidebar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [categories, setCategories] = useState({ categories: [], brands: [] })
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    search: "",
  })
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 4,
    total: 0,
    pages: 0,
  })

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    loadInitialData()
  }, [])

  useEffect(() => {
    loadProducts()
  }, [filters, pagination.page])

  const loadInitialData = async () => {
    try {
      const [categoriesData, featuredData] = await Promise.all([
        fetchCategories(),
        fetchProducts({ featured: "true", limit: 4 }),
      ])

      setCategories(categoriesData)
      setFeaturedProducts(featuredData.products)
    } catch (error) {
      console.error("[v0] Failed to load initial data:", error)
    }
  }

  const loadProducts = async () => {
    try {
      setLoading(true)
      const data = await fetchProducts({
        ...filters,
        page: pagination.page,
        limit: pagination.limit,
      })

      setProducts(data.products)
      setPagination(data.pagination)
    } catch (error) {
      console.error("[v0] Failed to load products:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    setPagination((prev) => ({ ...prev, page: 1 }))
  }

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, page }))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header onSearch={(search) => handleFilterChange({ ...filters, search })} />

      <main className="flex-1">
        <HeroSection />
        <FeaturedProducts products={featuredProducts} />

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              <aside className="lg:w-64 flex-shrink-0">
                <FilterSidebar categories={categories} filters={filters} onFilterChange={handleFilterChange} />
              </aside>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    {filters.category || filters.brand || filters.search ? "Результаты поиска" : "Все товары"}
                  </h2>
                  <p className="text-muted-foreground">Найдено {pagination.total} товаров</p>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <>
                    <ProductGrid products={products} />

                    {pagination.pages > 1 && (
                      <div className="flex items-center justify-center gap-2 mt-8">
                        <Button
                          variant="outline"
                          onClick={() => handlePageChange(pagination.page - 1)}
                          disabled={pagination.page === 1}
                        >
                          Назад
                        </Button>

                        {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                          <Button
                            key={page}
                            variant={page === pagination.page ? "default" : "outline"}
                            onClick={() => handlePageChange(page)}
                            className="w-10"
                          >
                            {page}
                          </Button>
                        ))}

                        <Button
                          variant="outline"
                          onClick={() => handlePageChange(pagination.page + 1)}
                          disabled={pagination.page === pagination.pages}
                        >
                          Вперед
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 z-50 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl border`}
          aria-label="Scroll to top"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}

    </div>
  );
}

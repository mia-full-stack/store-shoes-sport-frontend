import { ProductCard } from "@/components/product-card"

export function FeaturedProducts({ products }) {
  if (!products || products.length === 0) {
    return null
  }

  return (
    <section id="featured" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Популярные модели</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Самые востребованные кроссовки от топовых брендов. Проверенное качество и современный дизайн.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

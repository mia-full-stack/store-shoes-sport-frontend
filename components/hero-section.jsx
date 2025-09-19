import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Найди свои идеальные кроссовки</h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-pretty">
            Огромный выбор спортивной обуви от ведущих мировых брендов. Качество, комфорт и стиль в каждой паре.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="#featured">Популярные модели</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Все товары
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-black/10"></div>
    </section>
  )
}

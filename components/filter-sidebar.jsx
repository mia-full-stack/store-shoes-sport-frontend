"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"

export function FilterSidebar({ categories, filters, onFilterChange }) {
  const handleCategoryChange = (category) => {
    onFilterChange({
      ...filters,
      category: filters.category === category ? "" : category,
    })
  }

  const handleBrandChange = (brand) => {
    onFilterChange({
      ...filters,
      brand: filters.brand === brand ? "" : brand,
    })
  }

  const clearFilters = () => {
    onFilterChange({
      category: "",
      brand: "",
      search: "",
    })
  }

  const hasActiveFilters = filters.category || filters.brand || filters.search

  return (
    <div className="space-y-6">
      {hasActiveFilters && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Активные фильтры</CardTitle>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {filters.search && (
              <div className="flex items-center justify-between bg-muted px-2 py-1 rounded">
                <span className="text-sm">Поиск: {filters.search}</span>
                <Button variant="ghost" size="sm" onClick={() => onFilterChange({ ...filters, search: "" })}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}
            {filters.category && (
              <div className="flex items-center justify-between bg-muted px-2 py-1 rounded">
                <span className="text-sm">{filters.category}</span>
                <Button variant="ghost" size="sm" onClick={() => onFilterChange({ ...filters, category: "" })}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}
            {filters.brand && (
              <div className="flex items-center justify-between bg-muted px-2 py-1 rounded">
                <span className="text-sm">{filters.brand}</span>
                <Button variant="ghost" size="sm" onClick={() => onFilterChange({ ...filters, brand: "" })}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Категории</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {(categories.categories || []).map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={filters.category === category}
                onCheckedChange={() => handleCategoryChange(category)}
              />
              <Label htmlFor={`category-${category}`} className="text-sm font-normal cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Бренды</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {(categories.brands || []).map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brand === brand}
                onCheckedChange={() => handleBrandChange(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm font-normal cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

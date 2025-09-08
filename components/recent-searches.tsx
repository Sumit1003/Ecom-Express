"use client"

import { Search, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { recentSearches } from "@/lib/mock-data"

export function RecentSearches() {
  const handleSearchClick = (query: string) => {
    // Navigate to search results - will implement in product browsing task
    console.log("Search for:", query)
  }

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold text-foreground text-balance">Popular Searches</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            See what other customers are searching for and discover trending products
          </p>
        </div>

        {/* Search Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {recentSearches.map((search, index) => (
            <Button
              key={index}
              variant="outline"
              onClick={() => handleSearchClick(search)}
              className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Search className="w-4 h-4 mr-2" />
              {search}
            </Button>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Smart Search</h3>
            <p className="text-sm text-muted-foreground">
              Find products quickly with our intelligent search that understands what you're looking for
            </p>
          </div>

          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Trending Products</h3>
            <p className="text-sm text-muted-foreground">
              Stay up-to-date with the latest trends and popular products in your favorite categories
            </p>
          </div>

          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Badge className="w-6 h-6 bg-accent text-accent-foreground flex items-center justify-center p-0">%</Badge>
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Best Deals</h3>
            <p className="text-sm text-muted-foreground">
              Discover amazing discounts and special offers on quality products across all categories
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CategoriesGrid } from "@/components/categories-grid"

export default function CategoriesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Shop by Category</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our wide range of categories and find exactly what you're looking for. From electronics to
              fashion, we have everything you need.
            </p>
          </div>

          <CategoriesGrid />
        </div>
      </main>
      <Footer />
    </div>
  )
}

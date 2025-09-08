import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartContent } from "@/components/cart-content"

export default function CartPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CartContent />
      </main>
      <Footer />
    </div>
  )
}

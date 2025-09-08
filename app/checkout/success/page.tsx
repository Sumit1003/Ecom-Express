import Link from "next/link"
import { CheckCircle, Package, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function CheckoutSuccessPage() {
  const orderNumber = `ORD-${Date.now().toString().slice(-6)}`

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12">
        <Card className="w-full max-w-md text-center">
          <CardHeader className="pb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Order Confirmed!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <p className="text-muted-foreground">
                Thank you for your purchase! Your order has been successfully placed and is being processed.
              </p>
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm font-medium">Order Number</p>
                <p className="text-lg font-bold text-primary">{orderNumber}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                <Package className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium text-foreground">What's next?</p>
                  <p>You'll receive an email confirmation shortly with tracking information.</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/account" className="block">
                <Button className="w-full">
                  View Order Details
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/products" className="block">
                <Button variant="outline" className="w-full bg-transparent">
                  Continue Shopping
                </Button>
              </Link>
            </div>

            <div className="text-xs text-muted-foreground">
              <p>Need help? Contact our support team at support@shophub.com</p>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}

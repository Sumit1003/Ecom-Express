import Link from "next/link"
import { XCircle, CreditCard, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function CheckoutFailedPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12">
        <Card className="w-full max-w-md text-center">
          <CardHeader className="pb-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Payment Failed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert variant="destructive">
              <AlertDescription>
                We were unable to process your payment. Please check your payment information and try again.
              </AlertDescription>
            </Alert>

            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Common reasons for payment failure:</p>
              <ul className="text-left space-y-1 list-disc list-inside">
                <li>Insufficient funds</li>
                <li>Incorrect card information</li>
                <li>Card expired or blocked</li>
                <li>Network connection issues</li>
              </ul>
            </div>

            <div className="space-y-3">
              <Link href="/checkout" className="block">
                <Button className="w-full">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
              </Link>
              <Link href="/cart" className="block">
                <Button variant="outline" className="w-full bg-transparent">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Cart
                </Button>
              </Link>
            </div>

            <div className="text-xs text-muted-foreground">
              <p>
                If you continue to experience issues, please contact our support team at{" "}
                <a href="mailto:support@shophub.com" className="text-primary hover:underline">
                  support@shophub.com
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}

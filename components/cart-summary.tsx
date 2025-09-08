"use client"

import Link from "next/link"
import { ShoppingCart, Lock, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"

export function CartSummary() {
  const { state } = useCart()

  const subtotal = state.total
  const shipping = subtotal >= 50 ? 0 : 9.99
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  const freeShippingThreshold = 50
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <Card className="sticky top-24">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Order Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Free Shipping Progress */}
          {remainingForFreeShipping > 0 && (
            <div className="p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Truck className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Free Shipping</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Add <span className="font-semibold">${remainingForFreeShipping.toFixed(2)}</span> more to get free
                shipping!
              </p>
              <div className="w-full bg-border rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Price Breakdown */}
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Subtotal ({state.itemCount} {state.itemCount === 1 ? "item" : "items"})
              </span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <div className="text-right">
                {shipping === 0 ? (
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-green-600">FREE</span>
                    <Badge variant="secondary" className="text-xs">
                      Saved $9.99
                    </Badge>
                  </div>
                ) : (
                  <span className="font-medium">${shipping.toFixed(2)}</span>
                )}
              </div>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>

            <Separator />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout Button */}
          <Link href="/checkout" className="block">
            <Button className="w-full" size="lg">
              <Lock className="w-4 h-4 mr-2" />
              Proceed to Checkout
            </Button>
          </Link>

          {/* Security Badge */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock className="w-3 h-3" />
              <span>Secure checkout with SSL encryption</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">We Accept</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-2">
            <div className="aspect-[3/2] bg-muted rounded border border-border flex items-center justify-center">
              <span className="text-xs font-medium text-muted-foreground">VISA</span>
            </div>
            <div className="aspect-[3/2] bg-muted rounded border border-border flex items-center justify-center">
              <span className="text-xs font-medium text-muted-foreground">MC</span>
            </div>
            <div className="aspect-[3/2] bg-muted rounded border border-border flex items-center justify-center">
              <span className="text-xs font-medium text-muted-foreground">AMEX</span>
            </div>
            <div className="aspect-[3/2] bg-muted rounded border border-border flex items-center justify-center">
              <span className="text-xs font-medium text-muted-foreground">PP</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Policies */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Truck className="w-3 h-3" />
              <span>Free shipping on orders over $50</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border border-current flex items-center justify-center">
                <div className="w-1 h-1 bg-current rounded-full" />
              </div>
              <span>30-day return policy</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-3 h-3" />
              <span>Secure payment processing</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

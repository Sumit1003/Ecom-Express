"use client"

import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"
import type { CartItem as CartItemType } from "@/lib/cart-context"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(item.id)
    } else {
      updateQuantity(item.id, newQuantity)
    }
  }

  const itemTotal = item.price * item.quantity
  const discountPercentage = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : 0

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        {/* Product Image */}
        <Link href={`/products/${item.id}`} className="flex-shrink-0">
          <img
            src={item.image || "/placeholder.svg"}
            alt={item.name}
            className="w-20 h-20 object-cover rounded-lg border border-border hover:opacity-80 transition-opacity"
          />
        </Link>

        {/* Product Details */}
        <div className="flex-1 space-y-2">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <Link href={`/products/${item.id}`}>
                <h3 className="font-semibold text-card-foreground hover:text-primary transition-colors line-clamp-2">
                  {item.name}
                </h3>
              </Link>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground capitalize">{item.category}</span>
                {item.inStock ? (
                  <Badge variant="outline" className="text-xs">
                    In Stock
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="text-xs">
                    Out of Stock
                  </Badge>
                )}
              </div>
            </div>

            {/* Remove Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => removeItem(item.id)}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>

          {/* Price and Quantity Controls */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-card-foreground">${item.price}</span>
                {item.originalPrice && (
                  <>
                    <span className="text-sm text-muted-foreground line-through">${item.originalPrice}</span>
                    <Badge variant="destructive" className="text-xs">
                      -{discountPercentage}%
                    </Badge>
                  </>
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                Subtotal: <span className="font-medium">${itemTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={!item.inStock}
                className="w-8 h-8 p-0"
              >
                <Minus className="w-3 h-3" />
              </Button>
              <span className="w-12 text-center text-sm font-medium">{item.quantity}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={!item.inStock}
                className="w-8 h-8 p-0"
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Separator />
    </div>
  )
}

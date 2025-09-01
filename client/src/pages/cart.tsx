import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Skeleton } from "@/components/ui/skeleton";

export default function Cart() {
  const { cartItems, cartTotal, isLoading, updateQuantity, removeItem, isUpdating, isRemoving } = useCart();

  const shippingCost = cartTotal > 100 ? 0 : 15.99;
  const taxRate = 0.08;
  const taxAmount = cartTotal * taxRate;
  const finalTotal = cartTotal + shippingCost + taxAmount;

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-8 w-48 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Start shopping to add items to your cart</p>
        <Link href="/products">
          <Button size="lg" data-testid="button-continue-shopping">
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8" data-testid="text-cart-title">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="p-6" data-testid={`card-cart-item-${item.id}`}>
                <CardContent className="p-0">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                      data-testid={`img-cart-item-${item.id}`}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg" data-testid={`text-cart-item-name-${item.id}`}>
                        {item.product.name}
                      </h3>
                      <p className="text-muted-foreground">{item.product.description}</p>
                      <div className="flex items-center mt-2">
                        <span className="text-lg font-bold text-primary" data-testid={`text-cart-item-price-${item.id}`}>
                          ${item.product.price}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity({ id: item.id, quantity: item.quantity - 1 })}
                        disabled={isUpdating}
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => {
                          const newQuantity = parseInt(e.target.value) || 1;
                          if (newQuantity > 0) {
                            updateQuantity({ id: item.id, quantity: newQuantity });
                          }
                        }}
                        className="w-16 text-center"
                        min="1"
                        disabled={isUpdating}
                        data-testid={`input-quantity-${item.id}`}
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity({ id: item.id, quantity: item.quantity + 1 })}
                        disabled={isUpdating || item.quantity >= item.product.stock}
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.id)}
                      disabled={isRemoving}
                      className="text-destructive hover:text-destructive/80"
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <CardContent className="p-0">
              <h2 className="text-xl font-semibold mb-4" data-testid="text-order-summary">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span data-testid="text-subtotal">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span data-testid="text-shipping">
                    {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span data-testid="text-tax">${taxAmount.toFixed(2)}</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary" data-testid="text-total">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <Link href="/checkout">
                <Button className="w-full py-3 font-semibold" size="lg" data-testid="button-checkout">
                  Proceed to Checkout
                </Button>
              </Link>
              
              <Link href="/products">
                <Button variant="outline" className="w-full mt-3 py-3" data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </Link>
              
              {shippingCost > 0 && (
                <p className="text-sm text-muted-foreground text-center mt-4">
                  Add ${(100 - cartTotal).toFixed(2)} more for free shipping
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

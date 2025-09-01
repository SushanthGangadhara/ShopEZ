import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Package, Truck } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

export default function Success() {
  const { cartItems, sessionId } = useCart();
  const [orderNumber] = useState(() => `SH-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);

  // Calculate totals from cart (before it gets cleared)
  const subtotal = cartItems.reduce((total, item) => {
    return total + (parseFloat(item.product.price) * item.quantity);
  }, 0);
  
  const shippingCost = subtotal > 100 ? 0 : 15.99;
  const taxAmount = subtotal * 0.08;
  const finalTotal = subtotal + shippingCost + taxAmount;

  useEffect(() => {
    // Clear cart after successful payment
    const clearCart = async () => {
      try {
        // In a real app, this would be handled by the payment webhook
        // For now, we'll clear it on the frontend
        localStorage.removeItem('cart-session-id');
      } catch (error) {
        console.error('Error clearing cart:', error);
      }
    };

    clearCart();
  }, []);

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <Card className="p-8">
        <CardContent className="p-0">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-success-title">
            Order Successful!
          </h1>
          <p className="text-muted-foreground mb-6">
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>
          
          <Card className="bg-muted p-6 mb-6">
            <CardContent className="p-0">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Order Number:</span>
                <span className="font-mono text-primary" data-testid="text-order-number">{orderNumber}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Total Amount:</span>
                <span className="font-bold text-primary" data-testid="text-order-total">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Estimated Delivery:</span>
                <span data-testid="text-delivery-date">
                  {estimatedDelivery.toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              A confirmation email has been sent to your email address
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button className="px-6 py-3" data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </Link>
              <Button variant="outline" className="px-6 py-3" data-testid="button-track-order">
                <Package className="w-4 h-4 mr-2" />
                Track Order
              </Button>
            </div>
          </div>

          {/* Order Items Summary */}
          {cartItems.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border">
              <h3 className="font-semibold mb-4 flex items-center justify-center">
                <Truck className="w-4 h-4 mr-2" />
                Order Items
              </h3>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm" data-testid={`item-summary-${item.id}`}>
                    <span>{item.product.name} × {item.quantity}</span>
                    <span>${(parseFloat(item.product.price) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

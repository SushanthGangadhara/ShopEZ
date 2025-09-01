import { useEffect, useState } from 'react';
import { useLocation, Link } from 'wouter';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Shield, Lock, CreditCard } from "lucide-react";

const CheckoutForm = () => {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Validate customer info
    if (!customerInfo.firstName || !customerInfo.lastName || !customerInfo.email || !customerInfo.address) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required shipping fields",
        variant: "destructive",
      });
      setIsProcessing(false);
      return;
    }

    // Validate payment info
    if (!paymentInfo.cardNumber || !paymentInfo.expiryDate || !paymentInfo.cvv || !paymentInfo.cardholderName) {
      toast({
        title: "Missing Payment Information",
        description: "Please fill in all payment fields",
        variant: "destructive",
      });
      setIsProcessing(false);
      return;
    }

    try {
      // Simulate payment processing with dummy API
      const response = await apiRequest("POST", "/api/confirm-payment", {
        clientSecret: "dummy_payment_intent",
        customerInfo,
        paymentInfo
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast({
          title: "Payment Successful",
          description: "Your order has been placed successfully!",
        });
        navigate('/success');
      } else {
        throw new Error("Payment failed");
      }
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    }
    
    setIsProcessing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Checkout Form */}
      <div className="space-y-8">
        {/* Shipping Information */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4" data-testid="text-shipping-info">Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={customerInfo.firstName}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, firstName: e.target.value }))}
                  placeholder="John"
                  required
                  data-testid="input-first-name"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={customerInfo.lastName}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, lastName: e.target.value }))}
                  placeholder="Doe"
                  required
                  data-testid="input-last-name"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="john@example.com"
                  required
                  data-testid="input-email"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                  id="address"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="123 Main Street"
                  required
                  data-testid="input-address"
                />
              </div>
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={customerInfo.city}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, city: e.target.value }))}
                  placeholder="New York"
                  required
                  data-testid="input-city"
                />
              </div>
              <div>
                <Label htmlFor="postalCode">Postal Code *</Label>
                <Input
                  id="postalCode"
                  value={customerInfo.postalCode}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, postalCode: e.target.value }))}
                  placeholder="10001"
                  required
                  data-testid="input-postal-code"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center" data-testid="text-payment-info">
              <CreditCard className="w-5 h-5 mr-2" />
              Payment Information
            </h2>
            <form onSubmit={handleSubmit} data-testid="form-payment">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardholderName">Cardholder Name *</Label>
                  <Input
                    id="cardholderName"
                    value={paymentInfo.cardholderName}
                    onChange={(e) => setPaymentInfo(prev => ({ ...prev, cardholderName: e.target.value }))}
                    placeholder="John Doe"
                    required
                    data-testid="input-cardholder-name"
                  />
                </div>
                <div>
                  <Label htmlFor="cardNumber">Card Number *</Label>
                  <Input
                    id="cardNumber"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => {
                      // Format card number with spaces
                      const value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                      const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                      setPaymentInfo(prev => ({ ...prev, cardNumber: formatted }));
                    }}
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    required
                    data-testid="input-card-number"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Use 4242 4242 4242 4242 for testing
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate">Expiry Date *</Label>
                    <Input
                      id="expiryDate"
                      value={paymentInfo.expiryDate}
                      onChange={(e) => {
                        // Format MM/YY
                        let value = e.target.value.replace(/\D/g, '');
                        if (value.length >= 2) {
                          value = value.substring(0, 2) + '/' + value.substring(2, 4);
                        }
                        setPaymentInfo(prev => ({ ...prev, expiryDate: value }));
                      }}
                      placeholder="MM/YY"
                      maxLength={5}
                      required
                      data-testid="input-expiry-date"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV *</Label>
                    <Input
                      id="cvv"
                      value={paymentInfo.cvv}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        setPaymentInfo(prev => ({ ...prev, cvv: value }));
                      }}
                      placeholder="123"
                      maxLength={4}
                      required
                      data-testid="input-cvv"
                    />
                  </div>
                </div>
              </div>
              
              <Button 
                type="submit" 
                disabled={isProcessing} 
                className="w-full mt-6"
                size="lg"
                data-testid="button-complete-order"
              >
                <Lock className="w-4 h-4 mr-2" />
                {isProcessing ? 'Processing Payment...' : 'Complete Order'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Order Summary Sidebar */}
      <OrderSummary />
    </div>
  );
};

function OrderSummary() {
  const { cartItems, cartTotal } = useCart();
  
  const shippingCost = cartTotal > 100 ? 0 : 15.99;
  const taxRate = 0.08;
  const taxAmount = cartTotal * taxRate;
  const finalTotal = cartTotal + shippingCost + taxAmount;

  return (
    <div>
      <Card className="sticky top-24">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4" data-testid="text-checkout-summary">Order Summary</h2>
          
          {/* Order Items */}
          <div className="space-y-3 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-3" data-testid={`item-checkout-${item.id}`}>
                <img 
                  src={item.product.imageUrl} 
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <span className="font-medium">
                  ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <Separator className="mb-4" />
          
          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span data-testid="text-checkout-subtotal">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span data-testid="text-checkout-shipping">
                {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span data-testid="text-checkout-tax">${taxAmount.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-primary" data-testid="text-checkout-total">${finalTotal.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground flex items-center justify-center">
              <Shield className="w-4 h-4 mr-1" />
              Your payment information is secure
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Checkout() {
  const { cartTotal } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (cartTotal === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to your cart before checkout",
        variant: "destructive",
      });
    }
  }, [cartTotal, toast]);

  if (cartTotal === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">No Items to Checkout</h1>
        <p className="text-muted-foreground mb-8">Your cart is empty. Add some items first!</p>
        <Button asChild>
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8" data-testid="text-checkout-title">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
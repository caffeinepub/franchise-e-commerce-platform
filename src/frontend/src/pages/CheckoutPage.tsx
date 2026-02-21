import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCart } from '../hooks/useCart';
import { useCheckout } from '../hooks/useCheckout';
import { useGetAllFranchises } from '../hooks/useQueries';
import ShippingForm from '../components/checkout/ShippingForm';
import OrderSummary from '../components/checkout/OrderSummary';
import { toast } from 'sonner';
import { PaymentStatus, FranchiseStatus } from '../backend';

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart();
  const { data: franchises } = useGetAllFranchises();
  const navigate = useNavigate();

  const defaultFranchise = franchises?.find((f) => f.status === FranchiseStatus.approved);
  const franchiseId = defaultFranchise?.id.toString() || '';

  const { shippingAddress, setShippingAddress, submitOrder, isPending } = useCheckout(franchiseId);

  const handleSubmit = async () => {
    if (!shippingAddress) {
      toast.error('Please fill in shipping information');
      return;
    }

    try {
      const order = await submitOrder(PaymentStatus.pending);
      toast.success('Order placed successfully!');
      navigate({
        to: '/checkout/success',
      });
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast.error(error.message || 'Failed to place order');
    }
  };

  if (cart.length === 0) {
    navigate({ to: '/cart' });
    return null;
  }

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent>
              <ShippingForm onSubmit={setShippingAddress} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <OrderSummary cart={cart} total={cartTotal} />
              <Button
                className="w-full"
                size="lg"
                onClick={handleSubmit}
                disabled={!shippingAddress || isPending}
              >
                {isPending ? 'Placing Order...' : 'Place Order'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

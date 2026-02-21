import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useGetOrder } from '../hooks/useQueries';
import OrderStatusTimeline from '../components/OrderStatusTimeline';
import { Package } from 'lucide-react';
import { PaymentStatus, OrderStatus } from '../backend';

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [searchId, setSearchId] = useState('');
  const { data: order, isLoading, error } = useGetOrder(searchId);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchId(orderId);
  };

  const getStatusString = (status: OrderStatus): string => {
    switch (status) {
      case OrderStatus.placed: return 'placed';
      case OrderStatus.processing: return 'processing';
      case OrderStatus.shipped: return 'shipped';
      case OrderStatus.delivered: return 'delivered';
      case OrderStatus.cancelled: return 'cancelled';
      default: return 'unknown';
    }
  };

  const getPaymentStatusString = (status: PaymentStatus): string => {
    switch (status) {
      case PaymentStatus.pending: return 'pending';
      case PaymentStatus.completed: return 'completed';
      case PaymentStatus.failed: return 'failed';
      default: return 'unknown';
    }
  };

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Track Your Order</h1>

      <Card className="max-w-2xl mx-auto mb-8">
        <CardHeader>
          <CardTitle>Enter Order Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="orderId">Order ID</Label>
              <Input
                id="orderId"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Enter your order ID"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Searching...' : 'Track Order'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <Card className="max-w-2xl mx-auto border-destructive">
          <CardContent className="pt-6 text-center">
            <Package className="h-12 w-12 text-destructive mx-auto mb-2" />
            <p className="text-destructive">Order not found. Please check your order ID and try again.</p>
          </CardContent>
        </Card>
      )}

      {order && (
        <div className="max-w-2xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Number:</span>
                <span className="font-semibold">{order.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Amount:</span>
                <span className="font-semibold">${order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Status:</span>
                <span className="font-semibold capitalize">{getPaymentStatusString(order.paymentStatus)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <OrderStatusTimeline status={getStatusString(order.orderStatus)} createdAt={Number(order.createdAt)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>Product ID: {item.productId.toString()}</span>
                    <span>Qty: {item.quantity.toString()} × ${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

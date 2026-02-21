import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useGetCallerUserProfile, useGetOrdersByFranchise, useUpdateOrder } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { OrderStatus, PaymentStatus } from '../../backend';

export default function OrdersManagementPage() {
  const { data: userProfile } = useGetCallerUserProfile();
  const franchiseId = userProfile?.franchiseId?.toString() || '';
  const { data: orders, isLoading } = useGetOrdersByFranchise(franchiseId);
  const { mutateAsync: updateOrder } = useUpdateOrder();

  const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await updateOrder({ id: orderId, orderStatus: newStatus });
      toast.success('Order status updated');
    } catch (error) {
      toast.error('Failed to update order status');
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

  const getOrderStatusString = (status: OrderStatus): string => {
    switch (status) {
      case OrderStatus.placed: return 'placed';
      case OrderStatus.processing: return 'processing';
      case OrderStatus.shipped: return 'shipped';
      case OrderStatus.delivered: return 'delivered';
      case OrderStatus.cancelled: return 'cancelled';
      default: return 'unknown';
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Orders Management</h1>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order Number</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Order Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    Loading orders...
                  </TableCell>
                </TableRow>
              ) : orders && orders.length > 0 ? (
                orders.map((order) => (
                  <TableRow key={order.id.toString()}>
                    <TableCell className="font-medium">{order.orderNumber}</TableCell>
                    <TableCell>${order.totalAmount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={order.paymentStatus === PaymentStatus.completed ? 'default' : 'secondary'}>
                        {getPaymentStatusString(order.paymentStatus)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge>{getOrderStatusString(order.orderStatus)}</Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      {order.orderStatus === OrderStatus.placed && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusUpdate(order.id.toString(), OrderStatus.processing)}
                        >
                          Process
                        </Button>
                      )}
                      {order.orderStatus === OrderStatus.processing && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusUpdate(order.id.toString(), OrderStatus.shipped)}
                        >
                          Ship
                        </Button>
                      )}
                      {order.orderStatus === OrderStatus.shipped && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusUpdate(order.id.toString(), OrderStatus.delivered)}
                        >
                          Deliver
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No orders found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

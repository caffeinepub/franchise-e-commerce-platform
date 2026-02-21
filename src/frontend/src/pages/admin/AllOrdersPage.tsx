import { Card, CardContent } from '@/components/ui/card';
import { useGetAllOrders } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PaymentStatus, OrderStatus } from '../../backend';

export default function AllOrdersPage() {
  const { data: orders, isLoading } = useGetAllOrders();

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
      <h1 className="text-4xl font-bold mb-8">All Orders</h1>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order Number</TableHead>
                <TableHead>Customer ID</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Order Status</TableHead>
                <TableHead>Commission</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    Loading orders...
                  </TableCell>
                </TableRow>
              ) : orders && orders.length > 0 ? (
                orders.map((order) => (
                  <TableRow key={order.id.toString()}>
                    <TableCell className="font-medium">{order.orderNumber}</TableCell>
                    <TableCell className="font-mono text-xs">{order.customerId.toString().slice(0, 10)}...</TableCell>
                    <TableCell>${order.totalAmount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={order.paymentStatus === PaymentStatus.completed ? 'default' : 'secondary'}>
                        {getPaymentStatusString(order.paymentStatus)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge>{getOrderStatusString(order.orderStatus)}</Badge>
                    </TableCell>
                    <TableCell>${order.commission.toFixed(2)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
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

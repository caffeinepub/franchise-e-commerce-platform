import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { useGetCallerUserProfile, useGetOrdersByFranchise, useGetCommissionsByFranchise } from '../../hooks/useQueries';
import { OrderStatus, PayoutStatus } from '../../backend';

export default function FranchiseDashboardPage() {
  const { data: userProfile } = useGetCallerUserProfile();
  const franchiseId = userProfile?.franchiseId?.toString() || '';
  const { data: orders } = useGetOrdersByFranchise(franchiseId);
  const { data: commissions } = useGetCommissionsByFranchise(franchiseId);

  const pendingOrders = orders?.filter((o) => o.orderStatus === OrderStatus.placed || o.orderStatus === OrderStatus.processing).length || 0;
  const totalEarnings = commissions?.reduce((sum, c) => sum + c.commissionAmount, 0) || 0;
  const pendingPayouts = commissions?.filter((c) => c.payoutStatus === PayoutStatus.pending).reduce((sum, c) => sum + c.commissionAmount, 0) || 0;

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

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Franchise Dashboard</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders?.length || 0}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingOrders}</div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalEarnings.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Payouts</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${pendingPayouts.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {orders?.slice(0, 5).map((order) => (
              <div key={order.id.toString()} className="flex justify-between items-center py-2 border-b last:border-0">
                <div>
                  <p className="font-medium">{order.orderNumber}</p>
                  <p className="text-sm text-muted-foreground capitalize">{getStatusString(order.orderStatus)}</p>
                </div>
                <p className="font-semibold">${order.totalAmount.toFixed(2)}</p>
              </div>
            ))}
            {(!orders || orders.length === 0) && (
              <p className="text-center text-muted-foreground py-4">No orders yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Store, ShoppingCart, DollarSign } from 'lucide-react';
import { useGetAllProducts, useGetAllFranchises, useGetAllOrders } from '../../hooks/useQueries';
import { FranchiseStatus, OrderStatus } from '../../backend';

export default function AdminDashboardPage() {
  const { data: products } = useGetAllProducts();
  const { data: franchises } = useGetAllFranchises();
  const { data: orders } = useGetAllOrders();

  const totalRevenue = orders?.reduce((sum, order) => sum + order.totalAmount, 0) || 0;
  const activeProducts = products?.filter((p) => p.isActive).length || 0;
  const approvedFranchises = franchises?.filter((f) => f.status === FranchiseStatus.approved).length || 0;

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
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products?.length || 0}</div>
            <p className="text-xs text-muted-foreground">{activeProducts} active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Franchises</CardTitle>
            <Store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{franchises?.length || 0}</div>
            <p className="text-xs text-muted-foreground">{approvedFranchises} approved</p>
          </CardContent>
        </Card>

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
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">All time</p>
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

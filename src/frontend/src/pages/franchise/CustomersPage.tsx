import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetCallerUserProfile, useGetOrdersByFranchise } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function CustomersPage() {
  const { data: userProfile } = useGetCallerUserProfile();
  const franchiseId = userProfile?.franchiseId?.toString() || '';
  const { data: orders, isLoading } = useGetOrdersByFranchise(franchiseId);

  const customerMap = new Map<string, { id: string; orderCount: number; totalSpent: number }>();
  
  orders?.forEach((order) => {
    const customerId = order.customerId.toString();
    const existing = customerMap.get(customerId);
    if (existing) {
      existing.orderCount++;
      existing.totalSpent += order.totalAmount;
    } else {
      customerMap.set(customerId, {
        id: customerId,
        orderCount: 1,
        totalSpent: order.totalAmount,
      });
    }
  });

  const customers = Array.from(customerMap.values());

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Customers</h1>

      <Card>
        <CardHeader>
          <CardTitle>Customer List</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer ID</TableHead>
                <TableHead>Order Count</TableHead>
                <TableHead>Total Spent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8">
                    Loading customers...
                  </TableCell>
                </TableRow>
              ) : customers.length > 0 ? (
                customers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell className="font-mono text-xs">{customer.id.slice(0, 20)}...</TableCell>
                    <TableCell>{customer.orderCount}</TableCell>
                    <TableCell>${customer.totalSpent.toFixed(2)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                    No customers yet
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

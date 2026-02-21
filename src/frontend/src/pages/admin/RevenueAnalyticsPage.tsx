import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetAllOrders } from '../../hooks/useQueries';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function RevenueAnalyticsPage() {
  const { data: orders } = useGetAllOrders();

  const revenueData = orders?.reduce((acc: any[], order) => {
    const date = new Date(Number(order.createdAt) / 1000000).toLocaleDateString();
    const existing = acc.find((item) => item.date === date);
    if (existing) {
      existing.revenue += order.totalAmount;
    } else {
      acc.push({ date, revenue: order.totalAmount });
    }
    return acc;
  }, []) || [];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Revenue Analytics</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Revenue Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

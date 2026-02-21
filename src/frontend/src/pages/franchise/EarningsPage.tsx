import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetCallerUserProfile, useGetCommissionsByFranchise } from '../../hooks/useQueries';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PayoutStatus } from '../../backend';

export default function EarningsPage() {
  const { data: userProfile } = useGetCallerUserProfile();
  const franchiseId = userProfile?.franchiseId?.toString() || '';
  const { data: commissions } = useGetCommissionsByFranchise(franchiseId);

  const totalEarnings = commissions?.reduce((sum, c) => sum + c.commissionAmount, 0) || 0;
  const pendingPayouts = commissions?.filter((c) => c.payoutStatus === PayoutStatus.pending).reduce((sum, c) => sum + c.commissionAmount, 0) || 0;
  const paidPayouts = commissions?.filter((c) => c.payoutStatus === PayoutStatus.paid).reduce((sum, c) => sum + c.commissionAmount, 0) || 0;

  const earningsData = commissions?.reduce((acc: any[], commission) => {
    const date = new Date(Number(commission.createdAt) / 1000000).toLocaleDateString();
    const existing = acc.find((item) => item.date === date);
    if (existing) {
      existing.earnings += commission.commissionAmount;
    } else {
      acc.push({ date, earnings: commission.commissionAmount });
    }
    return acc;
  }, []) || [];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Earnings</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalEarnings.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Pending Payouts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">${pendingPayouts.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Paid Payouts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${paidPayouts.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Earnings Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={earningsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="earnings" stroke="hsl(var(--primary))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

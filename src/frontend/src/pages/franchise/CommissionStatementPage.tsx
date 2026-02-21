import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGetCallerUserProfile, useGetCommissionsByFranchise } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Download } from 'lucide-react';
import { PayoutStatus } from '../../backend';

export default function CommissionStatementPage() {
  const { data: userProfile } = useGetCallerUserProfile();
  const franchiseId = userProfile?.franchiseId?.toString() || '';
  const { data: commissions, isLoading } = useGetCommissionsByFranchise(franchiseId);

  const handleDownload = () => {
    if (!commissions) return;

    const csvContent = [
      ['Date', 'Order ID', 'Commission Amount', 'Payout Status'],
      ...commissions.map((c) => [
        new Date(Number(c.createdAt) / 1000000).toLocaleDateString(),
        c.orderId.toString(),
        c.commissionAmount.toFixed(2),
        c.payoutStatus === PayoutStatus.paid ? 'Paid' : 'Pending',
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `commission-statement-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getPayoutStatusString = (status: PayoutStatus): string => {
    return status === PayoutStatus.paid ? 'paid' : 'pending';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Commission Statements</h1>
        <Button onClick={handleDownload} disabled={!commissions || commissions.length === 0}>
          <Download className="mr-2 h-4 w-4" />
          Download CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Commission History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Commission Amount</TableHead>
                <TableHead>Payout Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8">
                    Loading commissions...
                  </TableCell>
                </TableRow>
              ) : commissions && commissions.length > 0 ? (
                commissions.map((commission) => (
                  <TableRow key={commission.id.toString()}>
                    <TableCell>
                      {new Date(Number(commission.createdAt) / 1000000).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {commission.orderId.toString().slice(0, 15)}...
                    </TableCell>
                    <TableCell>${commission.commissionAmount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={commission.payoutStatus === PayoutStatus.paid ? 'default' : 'secondary'}>
                        {getPayoutStatusString(commission.payoutStatus)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No commissions yet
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

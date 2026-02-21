import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useGetAllFranchises, useUpdateFranchise } from '../../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { FranchiseStatus } from '../../backend';
import type { Franchise } from '../../backend';

export default function FranchiseApprovalPage() {
  const { data: franchises, isLoading } = useGetAllFranchises();
  const { mutateAsync: updateFranchise } = useUpdateFranchise();

  const handleStatusChange = async (franchise: Franchise, newStatus: FranchiseStatus) => {
    try {
      await updateFranchise({ ...franchise, status: newStatus });
      toast.success('Franchise status updated');
    } catch (error) {
      toast.error('Failed to update franchise status');
    }
  };

  const getStatusString = (status: FranchiseStatus): string => {
    switch (status) {
      case FranchiseStatus.pending: return 'pending';
      case FranchiseStatus.approved: return 'approved';
      case FranchiseStatus.suspended: return 'suspended';
      default: return 'unknown';
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Franchise Management</h1>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Subdomain</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Commission Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    Loading franchises...
                  </TableCell>
                </TableRow>
              ) : franchises && franchises.length > 0 ? (
                franchises.map((franchise) => (
                  <TableRow key={franchise.id.toString()}>
                    <TableCell className="font-medium">{franchise.name}</TableCell>
                    <TableCell>{franchise.subdomain}</TableCell>
                    <TableCell>{franchise.location}</TableCell>
                    <TableCell>{franchise.commissionRate}%</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          franchise.status === FranchiseStatus.approved
                            ? 'default'
                            : franchise.status === FranchiseStatus.suspended
                            ? 'destructive'
                            : 'secondary'
                        }
                      >
                        {getStatusString(franchise.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      {franchise.status !== FranchiseStatus.approved && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusChange(franchise, FranchiseStatus.approved)}
                        >
                          Approve
                        </Button>
                      )}
                      {franchise.status !== FranchiseStatus.suspended && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusChange(franchise, FranchiseStatus.suspended)}
                        >
                          Suspend
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No franchises found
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

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function InventoryAllocationPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Inventory Allocation</h1>

      <Card>
        <CardHeader>
          <CardTitle>Allocate Stock to Franchises</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Inventory allocation grid will be displayed here. This feature allows you to assign
            specific stock quantities to each franchise for each product.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

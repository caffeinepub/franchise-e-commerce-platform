import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X } from 'lucide-react';

interface ProductFiltersProps {
  filters: {
    search: string;
    category: string;
    priceMin: number;
    priceMax: number;
    inStock: boolean;
  };
  setFilters: (filters: any) => void;
  clearFilters: () => void;
}

export default function ProductFilters({ filters, setFilters, clearFilters }: ProductFiltersProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filters</CardTitle>
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            placeholder="Enter category..."
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Price Range: ${filters.priceMin} - ${filters.priceMax}</Label>
          <Slider
            min={0}
            max={1000}
            step={10}
            value={[filters.priceMin, filters.priceMax]}
            onValueChange={([min, max]) => setFilters({ ...filters, priceMin: min, priceMax: max })}
            className="mt-2"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="inStock"
            checked={filters.inStock}
            onCheckedChange={(checked) => setFilters({ ...filters, inStock: !!checked })}
          />
          <Label htmlFor="inStock" className="cursor-pointer">
            In stock only
          </Label>
        </div>
      </CardContent>
    </Card>
  );
}

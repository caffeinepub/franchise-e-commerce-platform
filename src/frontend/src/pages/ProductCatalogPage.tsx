import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Package } from 'lucide-react';
import { useGetAllProducts } from '../hooks/useQueries';
import AddToCartButton from '../components/AddToCartButton';
import ProductFilters from '../components/ProductFilters';
import { useProductFilters } from '../hooks/useProductFilters';

export default function ProductCatalogPage() {
  const { data: products, isLoading } = useGetAllProducts();
  const { filteredProducts, filters, setFilters, clearFilters } = useProductFilters(products || []);
  const navigate = useNavigate();

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Product Catalog</h1>

      <div className="grid lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <ProductFilters filters={filters} setFilters={setFilters} clearFilters={clearFilters} />
        </aside>

        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="aspect-square bg-muted animate-pulse" />
                  <CardContent className="p-4">
                    <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div className="mb-4 text-sm text-muted-foreground">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Card key={product.id.toString()} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div 
                      className="aspect-square bg-muted flex items-center justify-center cursor-pointer"
                      onClick={() => navigate({ to: '/products/$id', params: { id: product.id.toString() } })}
                    >
                      {product.images.length > 0 ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="h-16 w-16 text-muted-foreground" />
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 
                        className="font-semibold mb-1 hover:text-primary transition-colors cursor-pointer"
                        onClick={() => navigate({ to: '/products/$id', params: { id: product.id.toString() } })}
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {product.description}
                      </p>
                      <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">
                        Stock: {product.globalStock.toString()}
                      </p>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <AddToCartButton
                        productId={product.id.toString()}
                        name={product.name}
                        price={product.price}
                        image={product.images[0] || ''}
                        variant="outline"
                        size="sm"
                      />
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

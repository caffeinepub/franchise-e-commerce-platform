import { useParams, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Package } from 'lucide-react';
import { useGetProduct } from '../hooks/useQueries';
import AddToCartButton from '../components/AddToCartButton';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function ProductDetailsPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const { data: product, isLoading } = useGetProduct(id);

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/4 mb-8" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-square bg-muted rounded" />
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/4" />
              <div className="h-20 bg-muted rounded" />
              <div className="h-10 bg-muted rounded w-1/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-8">
        <div className="text-center py-12">
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Product not found</h2>
          <Link to="/products">
            <Button variant="outline">Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <Link to="/products">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          {product.images.length > 0 ? (
            <Carousel className="w-full">
              <CarouselContent>
                {product.images.map((image, index) => (
                  <CarouselItem key={index}>
                    <Card>
                      <CardContent className="p-0">
                        <img
                          src={image}
                          alt={`${product.name} - ${index + 1}`}
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {product.images.length > 1 && (
                <>
                  <CarouselPrevious />
                  <CarouselNext />
                </>
              )}
            </Carousel>
          ) : (
            <Card>
              <CardContent className="aspect-square flex items-center justify-center">
                <Package className="h-24 w-24 text-muted-foreground" />
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
            <Badge variant={product.isActive ? 'default' : 'secondary'}>
              {product.isActive ? 'Active' : 'Inactive'}
            </Badge>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Category</p>
            <p className="font-medium">{product.category}</p>
          </div>

          <div>
            <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Stock Availability</p>
            <p className="font-medium">
              {product.globalStock > 0n ? (
                <span className="text-green-600">{product.globalStock.toString()} units available</span>
              ) : (
                <span className="text-destructive">Out of stock</span>
              )}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          <div className="pt-4">
            {product.globalStock > 0n && product.isActive ? (
              <AddToCartButton
                productId={product.id.toString()}
                name={product.name}
                price={product.price}
                image={product.images[0] || ''}
                size="lg"
              />
            ) : (
              <Button size="lg" disabled>
                Out of Stock
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

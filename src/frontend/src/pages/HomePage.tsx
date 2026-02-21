import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { ArrowRight, Package, TrendingUp, Users } from 'lucide-react';
import { useGetAllProducts } from '../hooks/useQueries';
import AddToCartButton from '../components/AddToCartButton';
import { useAuth } from '../hooks/useAuth';
import ProfileSetupModal from '../components/ProfileSetupModal';

export default function HomePage() {
  const { data: products, isLoading } = useGetAllProducts();
  const { isAuthenticated, userProfile, profileLoading } = useAuth();
  const navigate = useNavigate();

  const featuredProducts = products?.filter((p) => p.isActive).slice(0, 6) || [];

  const showProfileSetup = isAuthenticated && !profileLoading && userProfile === null;

  return (
    <>
      <ProfileSetupModal open={showProfileSetup} />
      
      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Multi-Tenant Franchise E-Commerce Platform
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Empower your franchise network with centralized inventory, automated commissions, and seamless order management.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg" onClick={() => navigate({ to: '/products' })}>
                  Browse Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate({ to: '/track-order' })}>
                  Track Order
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/40">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose FranchiseHub?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <Package className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Centralized Inventory</h3>
                  <p className="text-muted-foreground">
                    Manage global stock and allocate inventory to franchises with ease.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <TrendingUp className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Automated Commissions</h3>
                  <p className="text-muted-foreground">
                    Automatic commission calculation and tracking for every order.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Multi-Role Access</h3>
                  <p className="text-muted-foreground">
                    Role-based dashboards for admins, franchises, and customers.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Featured Products</h2>
              <Button variant="outline" onClick={() => navigate({ to: '/products' })}>
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {isLoading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-square bg-muted animate-pulse" />
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                      <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map((product) => (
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
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {product.description}
                      </p>
                      <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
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
            )}
          </div>
        </section>
      </div>
    </>
  );
}

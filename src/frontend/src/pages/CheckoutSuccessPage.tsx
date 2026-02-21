import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function CheckoutSuccessPage() {
  return (
    <div className="container py-16">
      <div className="max-w-2xl mx-auto text-center">
        <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-2">Order Placed Successfully!</h1>
        <p className="text-muted-foreground mb-8">
          Thank you for your order. We'll send you a confirmation email shortly.
        </p>

        <Card className="mb-8">
          <CardContent className="p-6 text-left">
            <p className="text-muted-foreground text-center">
              Your order has been received and is being processed.
            </p>
          </CardContent>
        </Card>

        <div className="flex gap-4 justify-center">
          <Link to="/track-order">
            <Button variant="outline">Track Order</Button>
          </Link>
          <Link to="/products">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

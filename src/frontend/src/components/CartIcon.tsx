import { Link } from '@tanstack/react-router';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '../hooks/useCart';

export default function CartIcon() {
  const { cartItemCount } = useCart();

  return (
    <Link to="/cart" className="relative">
      <Button variant="ghost" size="icon">
        <ShoppingCart className="h-5 w-5" />
        {cartItemCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -right-2 -top-2 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
          >
            {cartItemCount}
          </Badge>
        )}
      </Button>
    </Link>
  );
}

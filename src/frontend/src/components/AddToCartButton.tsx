import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { toast } from 'sonner';

interface AddToCartButtonProps {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity?: number;
  variant?: 'default' | 'outline' | 'secondary';
  size?: 'default' | 'sm' | 'lg';
}

export default function AddToCartButton({
  productId,
  name,
  price,
  image,
  quantity = 1,
  variant = 'default',
  size = 'default',
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({ productId, name, price, image, quantity });
    setAdded(true);
    toast.success(`${name} added to cart`);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Button onClick={handleAddToCart} variant={variant} size={size} disabled={added}>
      {added ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Added
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </>
      )}
    </Button>
  );
}

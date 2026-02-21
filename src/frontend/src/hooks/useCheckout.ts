import { useState } from 'react';
import { useCreateOrder } from './useQueries';
import { useCart } from './useCart';
import { PaymentStatus, OrderStatus } from '../backend';
import type { OrderItem } from '../backend';
import { Principal } from '@dfinity/principal';

export interface ShippingAddress {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
}

export function useCheckout(franchiseId: string) {
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);
  const { mutateAsync: createOrder, isPending, error } = useCreateOrder();
  const { cart, clearCart } = useCart();

  const submitOrder = async (paymentStatus: PaymentStatus = PaymentStatus.pending) => {
    if (!shippingAddress) {
      throw new Error('Shipping address is required');
    }

    if (cart.length === 0) {
      throw new Error('Cart is empty');
    }

    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const items: OrderItem[] = cart.map((item) => ({
      productId: Principal.fromText(item.productId),
      quantity: BigInt(item.quantity),
      price: item.price,
    }));

    const order = await createOrder({
      orderNumber,
      franchiseId,
      items,
      paymentStatus,
      orderStatus: OrderStatus.placed,
    });

    clearCart();
    return order;
  };

  return {
    shippingAddress,
    setShippingAddress,
    submitOrder,
    isPending,
    error,
  };
}

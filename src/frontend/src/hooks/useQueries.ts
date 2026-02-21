import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, Franchise, OrderData, Commission, InventoryAllocation, UserProfile, User, OrderItem, OrderStatus, PaymentStatus, PayoutStatus, FranchiseStatus } from '../backend';
import { Principal } from '@dfinity/principal';

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProduct(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ['product', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProduct(Principal.fromText(id));
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createProduct(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateProduct(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useGetAllFranchises() {
  const { actor, isFetching } = useActor();

  return useQuery<Franchise[]>({
    queryKey: ['franchises'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFranchises();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFranchise(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Franchise | null>({
    queryKey: ['franchise', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFranchise(Principal.fromText(id));
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateFranchise() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (franchise: Franchise) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createFranchise(franchise);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['franchises'] });
    },
  });
}

export function useUpdateFranchise() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (franchise: Franchise) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateFranchise(franchise);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['franchises'] });
    },
  });
}

export function useGetAllOrders() {
  const { actor, isFetching } = useActor();

  return useQuery<OrderData[]>({
    queryKey: ['orders', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetOrdersByFranchise(franchiseId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<OrderData[]>({
    queryKey: ['orders', 'franchise', franchiseId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOrdersByFranchise(Principal.fromText(franchiseId));
    },
    enabled: !!actor && !isFetching && !!franchiseId,
  });
}

export function useGetOrdersByCustomer(customerId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<OrderData[]>({
    queryKey: ['orders', 'customer', customerId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOrdersByCustomer(Principal.fromText(customerId));
    },
    enabled: !!actor && !isFetching && !!customerId,
  });
}

export function useGetOrder(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<OrderData | null>({
    queryKey: ['order', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(Principal.fromText(id));
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      orderNumber,
      franchiseId,
      items,
      paymentStatus,
      orderStatus,
    }: {
      orderNumber: string;
      franchiseId: string;
      items: OrderItem[];
      paymentStatus: PaymentStatus;
      orderStatus: OrderStatus;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createOrder(
        orderNumber,
        Principal.fromText(franchiseId),
        items,
        paymentStatus,
        orderStatus
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useUpdateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, orderStatus }: { id: string; orderStatus: OrderStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateOrder(Principal.fromText(id), orderStatus);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useGetCommissionsByFranchise(franchiseId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Commission[]>({
    queryKey: ['commissions', franchiseId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCommissionsByFranchise(Principal.fromText(franchiseId));
    },
    enabled: !!actor && !isFetching && !!franchiseId,
  });
}

export function useUpdateCommissionPayoutStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ commissionId, status }: { commissionId: string; status: PayoutStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateCommissionPayoutStatus(Principal.fromText(commissionId), status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['commissions'] });
    },
  });
}

export function useGetInventoryByFranchise(franchiseId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<InventoryAllocation[]>({
    queryKey: ['inventory', franchiseId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getInventoryByFranchise(Principal.fromText(franchiseId));
    },
    enabled: !!actor && !isFetching && !!franchiseId,
  });
}

export function useUpdateInventory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      productId,
      franchiseId,
      allocatedStock,
    }: {
      productId: string;
      franchiseId: string;
      allocatedStock: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateInventory(
        Principal.fromText(productId),
        Principal.fromText(franchiseId),
        allocatedStock
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

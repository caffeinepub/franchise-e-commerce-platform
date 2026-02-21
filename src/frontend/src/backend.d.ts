import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    isApproved: boolean;
    name: string;
    role: Role;
    email: string;
    franchiseId?: Principal;
}
export interface InventoryAllocation {
    productId: Principal;
    allocatedStock: bigint;
    franchiseId: Principal;
}
export interface User {
    id: Principal;
    isApproved: boolean;
    password: string;
    name: string;
    createdAt: bigint;
    role: Role;
    email: string;
    franchiseId?: Principal;
}
export interface OrderItem {
    productId: Principal;
    quantity: bigint;
    price: number;
}
export interface OrderData {
    id: Principal;
    paymentStatus: PaymentStatus;
    orderStatus: OrderStatus;
    createdAt: bigint;
    commission: number;
    totalAmount: number;
    commissionCalculated: boolean;
    customerId: Principal;
    items: Array<OrderItem>;
    orderNumber: string;
    franchiseId: Principal;
}
export interface Commission {
    id: Principal;
    payoutStatus: PayoutStatus;
    createdAt: bigint;
    orderId: Principal;
    commissionAmount: number;
    franchiseId: Principal;
}
export interface Franchise {
    id: Principal;
    status: FranchiseStatus;
    name: string;
    createdAt: bigint;
    commissionRate: number;
    bannerImage: string;
    location: string;
    subdomain: string;
}
export interface Product {
    id: Principal;
    name: string;
    globalStock: bigint;
    description: string;
    isActive: boolean;
    category: string;
    price: number;
    images: Array<string>;
}
export enum FranchiseStatus {
    pending = "pending",
    approved = "approved",
    suspended = "suspended"
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    placed = "placed",
    delivered = "delivered",
    processing = "processing"
}
export enum PaymentStatus {
    pending = "pending",
    completed = "completed",
    failed = "failed"
}
export enum PayoutStatus {
    pending = "pending",
    paid = "paid"
}
export enum Role {
    customer = "customer",
    superAdmin = "superAdmin",
    franchise = "franchise"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAuthentication(user: User): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createFranchise(franchise: Franchise): Promise<void>;
    createOrder(orderNumber: string, franchiseId: Principal, items: Array<OrderItem>, paymentStatus: PaymentStatus, orderStatus: OrderStatus): Promise<OrderData>;
    createProduct(product: Product): Promise<void>;
    deleteOrder(id: Principal): Promise<boolean>;
    getAllFranchises(): Promise<Array<Franchise>>;
    getAllOrders(): Promise<Array<OrderData>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCommissionsByFranchise(franchiseId: Principal): Promise<Array<Commission>>;
    getFranchise(id: Principal): Promise<Franchise | null>;
    getInventory(productId: Principal): Promise<InventoryAllocation | null>;
    getInventoryByFranchise(franchiseId: Principal): Promise<Array<InventoryAllocation>>;
    getOrder(id: Principal): Promise<OrderData | null>;
    getOrdersByCustomer(customerId: Principal): Promise<Array<OrderData>>;
    getOrdersByFranchise(franchiseId: Principal): Promise<Array<OrderData>>;
    getProduct(id: Principal): Promise<Product | null>;
    getUser(id: Principal): Promise<User | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateCommissionPayoutStatus(commissionId: Principal, status: PayoutStatus): Promise<void>;
    updateFranchise(franchise: Franchise): Promise<void>;
    updateInventory(productId: Principal, franchiseId: Principal, allocatedStock: bigint): Promise<void>;
    updateOrder(id: Principal, orderStatus: OrderStatus): Promise<void>;
    updateProduct(product: Product): Promise<void>;
    updateUser(user: User): Promise<void>;
}

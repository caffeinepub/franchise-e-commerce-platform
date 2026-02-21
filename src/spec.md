# Specification

## Summary
**Goal:** Build a multi-tenant franchise e-commerce SaaS platform with subdomain-based routing, role-based dashboards, inventory allocation, and automated commission tracking on the Internet Computer.

**Planned changes:**
- Implement Motoko backend with User, Franchise, Product, Inventory, Order, and Commission data models
- Build JWT-based authentication with role-based authorization (SUPER_ADMIN, FRANCHISE, CUSTOMER)
- Implement subdomain routing logic that resolves franchise from host header and auto-assigns orders
- Create automated commission calculation system triggered on order creation
- Build public storefront with product catalog, filtering/search, cart, checkout, and order tracking
- Create Super Admin dashboard with product management, franchise approval, inventory allocation grid, order control, and revenue analytics
- Create Franchise Owner dashboard with order fulfillment, earnings visualization, and commission statement downloads
- Implement React Query for state management and shopping cart persistence
- Apply custom design system with distinct color palette (avoiding blue/purple), using Tailwind CSS and Shadcn UI

**User-visible outcome:** Super admins can manage products, approve franchises, allocate inventory, and monitor revenue. Franchise owners access their subdomain storefront, manage assigned orders, track commissions, and download statements. Customers browse products on franchise-specific subdomains, place orders with automatic franchise assignment, and track order status.

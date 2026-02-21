import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Float "mo:core/Float";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import AccessControl "authorization/access-control";
import Random "mo:core/Random";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Stable Data Structures
  let users = Map.empty<Principal, User>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let franchises = Map.empty<Principal, Franchise>();
  let products = Map.empty<Principal, Product>();
  let inventories = Map.empty<Principal, InventoryAllocation>();
  let orders = Map.empty<Principal, OrderData>();
  let commissions = Map.empty<Principal, Commission>();

  // Types
  public type Role = {
    #superAdmin;
    #franchise;
    #customer;
  };

  public type FranchiseStatus = {
    #pending;
    #approved;
    #suspended;
  };

  public type PaymentStatus = {
    #pending;
    #completed;
    #failed;
  };

  public type OrderStatus = {
    #placed;
    #processing;
    #shipped;
    #delivered;
    #cancelled;
  };

  public type PayoutStatus = {
    #pending;
    #paid;
  };

  public type OrderItem = {
    productId : Principal;
    quantity : Nat;
    price : Float;
  };

  public type User = {
    id : Principal;
    name : Text;
    email : Text;
    password : Text;
    role : Role;
    franchiseId : ?Principal;
    isApproved : Bool;
    createdAt : Nat;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    role : Role;
    franchiseId : ?Principal;
    isApproved : Bool;
  };

  public type Franchise = {
    id : Principal;
    name : Text;
    subdomain : Text;
    location : Text;
    commissionRate : Float;
    status : FranchiseStatus;
    bannerImage : Text;
    createdAt : Nat;
  };

  public type Product = {
    id : Principal;
    name : Text;
    description : Text;
    category : Text;
    price : Float;
    globalStock : Nat;
    images : [Text];
    isActive : Bool;
  };

  public type OrderData = {
    id : Principal;
    orderNumber : Text;
    customerId : Principal;
    franchiseId : Principal;
    items : [OrderItem];
    totalAmount : Float;
    paymentStatus : PaymentStatus;
    orderStatus : OrderStatus;
    commissionCalculated : Bool;
    commission : Float;
    createdAt : Nat;
  };

  public type InventoryAllocation = {
    productId : Principal;
    franchiseId : Principal;
    allocatedStock : Nat;
  };

  public type Commission = {
    id : Principal;
    franchiseId : Principal;
    orderId : Principal;
    commissionAmount : Float;
    payoutStatus : PayoutStatus;
    createdAt : Nat;
  };

  // User Profile Management (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // User Management
  public shared ({ caller }) func addAuthentication(user : User) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add users");
    };
    users.add(user.id, user);

    // Create corresponding user profile
    let profile : UserProfile = {
      name = user.name;
      email = user.email;
      role = user.role;
      franchiseId = user.franchiseId;
      isApproved = user.isApproved;
    };
    userProfiles.add(user.id, profile);
  };

  public shared ({ caller }) func updateUser(user : User) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update users");
    };
    users.add(user.id, user);

    // Update corresponding user profile
    let profile : UserProfile = {
      name = user.name;
      email = user.email;
      role = user.role;
      franchiseId = user.franchiseId;
      isApproved = user.isApproved;
    };
    userProfiles.add(user.id, profile);
  };

  public query ({ caller }) func getUser(id : Principal) : async ?User {
    if (caller != id and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own user data");
    };
    users.get(id);
  };

  // Franchise Management
  public shared ({ caller }) func createFranchise(franchise : Franchise) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create franchises");
    };
    franchises.add(franchise.id, franchise);
  };

  public shared ({ caller }) func updateFranchise(franchise : Franchise) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update franchises");
    };
    franchises.add(franchise.id, franchise);
  };

  public query ({ caller }) func getFranchise(id : Principal) : async ?Franchise {
    // Allow authenticated users to view franchise details
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view franchises");
    };
    franchises.get(id);
  };

  public query ({ caller }) func getAllFranchises() : async [Franchise] {
    // Allow authenticated users to view all franchises
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view franchises");
    };
    franchises.values().toArray();
  };

  // Product Management
  public shared ({ caller }) func createProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    products.add(product.id, product);
  };

  public query ({ caller }) func getProduct(id : Principal) : async ?Product {
    // Allow any authenticated user to view products
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view products");
    };
    products.get(id);
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    // Allow any authenticated user to view products
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view products");
    };
    products.values().toArray();
  };

  // Inventory Management
  public shared ({ caller }) func updateInventory(productId : Principal, franchiseId : Principal, allocatedStock : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update inventory");
    };
    let inventory : InventoryAllocation = {
      productId;
      franchiseId;
      allocatedStock;
    };
    inventories.add(productId, inventory);
  };

  public query ({ caller }) func getInventory(productId : Principal) : async ?InventoryAllocation {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view inventory");
    };
    inventories.get(productId);
  };

  public query ({ caller }) func getInventoryByFranchise(franchiseId : Principal) : async [InventoryAllocation] {
    // Franchise owners can view their own inventory, admins can view all
    let userOpt = users.get(caller);
    switch (userOpt) {
      case (?user) {
        let isFranchiseOwner = switch (user.franchiseId) {
          case (?fId) { fId == franchiseId };
          case null { false };
        };
        if (not (AccessControl.isAdmin(accessControlState, caller) or isFranchiseOwner)) {
          Runtime.trap("Unauthorized: Can only view your own franchise inventory");
        };
      };
      case null {
        if (not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: User not found");
        };
      };
    };

    inventories.values().filter(func(inv) { inv.franchiseId == franchiseId }).toArray();
  };

  // Order Management
  public shared ({ caller }) func createOrder(
    orderNumber : Text,
    franchiseId : Principal,
    items : [OrderItem],
    paymentStatus : PaymentStatus,
    orderStatus : OrderStatus
  ) : async OrderData {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can create orders");
    };

    let id = (await Random.blob()).fromBlob();
    let now = Time.now().toNat();
    let totalAmount = items.foldLeft(
      0.0,
      func(acc, item) { acc + item.price * item.quantity.toFloat() }
    );

    // Get franchise commission rate
    let franchiseOpt = franchises.get(franchiseId);
    let commissionRate = switch (franchiseOpt) {
      case (?franchise) { franchise.commissionRate };
      case null { 0.0 };
    };

    let commission = totalAmount * commissionRate / 100.0;

    let order : OrderData = {
      id;
      orderNumber;
      customerId = caller;
      franchiseId;
      items;
      totalAmount;
      paymentStatus;
      orderStatus;
      commissionCalculated = true;
      commission;
      createdAt = now;
    };

    orders.add(id, order);

    // Create commission record
    let commissionRecord : Commission = {
      id = (await Random.blob()).fromBlob();
      franchiseId;
      orderId = id;
      commissionAmount = commission;
      payoutStatus = #pending;
      createdAt = now;
    };
    commissions.add(commissionRecord.id, commissionRecord);

    order;
  };

  public shared ({ caller }) func updateOrder(id : Principal, orderStatus : OrderStatus) : async () {
    let orderOpt = orders.get(id);
    switch (orderOpt) {
      case (?order) {
        // Only the customer who created the order or admin can update it
        if (order.customerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only update your own orders");
        };

        let updatedOrder : OrderData = {
          id = order.id;
          orderNumber = order.orderNumber;
          customerId = order.customerId;
          franchiseId = order.franchiseId;
          items = order.items;
          totalAmount = order.totalAmount;
          paymentStatus = order.paymentStatus;
          orderStatus;
          commissionCalculated = order.commissionCalculated;
          commission = order.commission;
          createdAt = order.createdAt;
        };
        orders.add(id, updatedOrder);
      };
      case null {
        Runtime.trap("Order not found");
      };
    };
  };

  public shared ({ caller }) func deleteOrder(id : Principal) : async Bool {
    let orderOpt = orders.get(id);
    switch (orderOpt) {
      case (?order) {
        // Only the customer who created the order or admin can delete it
        if (order.customerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only delete your own orders");
        };
        orders.remove(id);
        true;
      };
      case null { false };
    };
  };

  public query ({ caller }) func getOrder(id : Principal) : async ?OrderData {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view orders");
    };

    let orderOpt = orders.get(id);
    switch (orderOpt) {
      case (?order) {
        // Users can only view their own orders unless they're admin
        if (order.customerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          // Check if caller is franchise owner
          let userOpt = users.get(caller);
          let isFranchiseOwner = switch (userOpt) {
            case (?user) {
              switch (user.franchiseId) {
                case (?fId) { fId == order.franchiseId };
                case null { false };
              };
            };
            case null { false };
          };

          if (not isFranchiseOwner) {
            Runtime.trap("Unauthorized: Can only view your own orders");
          };
        };
        ?order;
      };
      case null { null };
    };
  };

  public query ({ caller }) func getAllOrders() : async [OrderData] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray();
  };

  public query ({ caller }) func getOrdersByCustomer(customerId : Principal) : async [OrderData] {
    // Users can only view their own orders unless they're admin
    if (customerId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own orders");
    };

    orders.values().filter(func(order) { order.customerId == customerId }).toArray();
  };

  public query ({ caller }) func getOrdersByFranchise(franchiseId : Principal) : async [OrderData] {
    // Franchise owners can view their own orders, admins can view all
    let userOpt = users.get(caller);
    switch (userOpt) {
      case (?user) {
        let isFranchiseOwner = switch (user.franchiseId) {
          case (?fId) { fId == franchiseId };
          case null { false };
        };
        if (not (AccessControl.isAdmin(accessControlState, caller) or isFranchiseOwner)) {
          Runtime.trap("Unauthorized: Can only view your own franchise orders");
        };
      };
      case null {
        if (not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: User not found");
        };
      };
    };

    orders.values().filter(func(order) { order.franchiseId == franchiseId }).toArray();
  };

  // Commission Management
  public query ({ caller }) func getCommissionsByFranchise(franchiseId : Principal) : async [Commission] {
    // Franchise owners can view their own commissions, admins can view all
    let userOpt = users.get(caller);
    switch (userOpt) {
      case (?user) {
        let isFranchiseOwner = switch (user.franchiseId) {
          case (?fId) { fId == franchiseId };
          case null { false };
        };
        if (not (AccessControl.isAdmin(accessControlState, caller) or isFranchiseOwner)) {
          Runtime.trap("Unauthorized: Can only view your own franchise commissions");
        };
      };
      case null {
        if (not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: User not found");
        };
      };
    };

    commissions.values().filter(func(comm) { comm.franchiseId == franchiseId }).toArray();
  };

  public shared ({ caller }) func updateCommissionPayoutStatus(commissionId : Principal, status : PayoutStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update commission payout status");
    };

    let commOpt = commissions.get(commissionId);
    switch (commOpt) {
      case (?comm) {
        let updated : Commission = {
          id = comm.id;
          franchiseId = comm.franchiseId;
          orderId = comm.orderId;
          commissionAmount = comm.commissionAmount;
          payoutStatus = status;
          createdAt = comm.createdAt;
        };
        commissions.add(commissionId, updated);
      };
      case null {
        Runtime.trap("Commission not found");
      };
    };
  };
};

import {
  users,
  restaurants,
  menuCategories,
  menuItems,
  orders,
  orderItems,
  categories,
  type User,
  type UpsertUser,
  type Restaurant,
  type InsertRestaurant,
  type MenuCategory,
  type InsertMenuCategory,
  type MenuItem,
  type InsertMenuItem,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type Category,
  type InsertCategory,
  type RestaurantWithMenu,
  type OrderWithDetails,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, like, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Category operations
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Restaurant operations
  getRestaurants(search?: string, category?: string): Promise<Restaurant[]>;
  getRestaurant(id: string): Promise<Restaurant | undefined>;
  getRestaurantWithMenu(id: string): Promise<RestaurantWithMenu | undefined>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;

  // Menu operations
  getMenuItems(restaurantId: string, categoryId?: string): Promise<MenuItem[]>;
  getMenuItem(id: string): Promise<MenuItem | undefined>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  createMenuCategory(category: InsertMenuCategory): Promise<MenuCategory>;

  // Order operations
  getOrders(userId: string): Promise<OrderWithDetails[]>;
  getOrder(id: string): Promise<OrderWithDetails | undefined>;
  createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<OrderWithDetails>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: sql`NOW()`,
        },
      })
      .returning();
    return user;
  }

  // Category operations
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  // Restaurant operations
  async getRestaurants(search?: string, category?: string, location?: string): Promise<Restaurant[]> {
    let baseQuery = db.select().from(restaurants);
    let conditions = [eq(restaurants.isActive, true)];

    if (search) {
      conditions.push(
        sql`${restaurants.name} ILIKE ${`%${search}%`} OR ${restaurants.cuisine} ILIKE ${`%${search}%`}`
      );
    }

    if (category) {
      conditions.push(
        sql`${restaurants.cuisine} ILIKE ${`%${category}%`}`
      );
    }

    if (location) {
      conditions.push(eq(restaurants.location, location));
    }

    return await baseQuery.where(and(...conditions)).orderBy(desc(restaurants.rating));
  }

  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.id, id));
    return restaurant;
  }

  async getRestaurantWithMenu(id: string): Promise<RestaurantWithMenu | undefined> {
    const restaurant = await this.getRestaurant(id);
    if (!restaurant) return undefined;

    const categories = await db
      .select()
      .from(menuCategories)
      .where(eq(menuCategories.restaurantId, id))
      .orderBy(menuCategories.sortOrder);

    const menuCategoriesWithItems = await Promise.all(
      categories.map(async (category) => {
        const items = await db
          .select()
          .from(menuItems)
          .where(and(
            eq(menuItems.categoryId, category.id),
            eq(menuItems.isAvailable, true)
          ))
          .orderBy(menuItems.sortOrder);

        return {
          ...category,
          menuItems: items,
        };
      })
    );

    return {
      ...restaurant,
      menuCategories: menuCategoriesWithItems,
    };
  }

  async createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant> {
    const [newRestaurant] = await db.insert(restaurants).values(restaurant).returning();
    return newRestaurant;
  }

  // Menu operations
  async getMenuItems(restaurantId: string, categoryId?: string): Promise<MenuItem[]> {
    let conditions = [
      eq(menuItems.restaurantId, restaurantId),
      eq(menuItems.isAvailable, true)
    ];

    if (categoryId) {
      conditions.push(eq(menuItems.categoryId, categoryId));
    }

    return await db
      .select()
      .from(menuItems)
      .where(and(...conditions))
      .orderBy(menuItems.sortOrder);
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    const [item] = await db.select().from(menuItems).where(eq(menuItems.id, id));
    return item;
  }

  async createMenuItem(item: InsertMenuItem): Promise<MenuItem> {
    const [newItem] = await db.insert(menuItems).values(item).returning();
    return newItem;
  }

  async createMenuCategory(category: InsertMenuCategory): Promise<MenuCategory> {
    const [newCategory] = await db.insert(menuCategories).values(category).returning();
    return newCategory;
  }

  // Order operations
  async getOrders(userId: string): Promise<OrderWithDetails[]> {
    const userOrders = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt));

    const ordersWithDetails = await Promise.all(
      userOrders.map(async (order) => {
        const [restaurant] = await db
          .select()
          .from(restaurants)
          .where(eq(restaurants.id, order.restaurantId));

        const items = await db
          .select({
            orderItem: orderItems,
            menuItem: menuItems,
          })
          .from(orderItems)
          .innerJoin(menuItems, eq(orderItems.menuItemId, menuItems.id))
          .where(eq(orderItems.orderId, order.id));

        return {
          ...order,
          restaurant,
          orderItems: items.map(item => ({
            ...item.orderItem,
            menuItem: item.menuItem,
          })),
        };
      })
    );

    return ordersWithDetails;
  }

  async getOrder(id: string): Promise<OrderWithDetails | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    if (!order) return undefined;

    const [restaurant] = await db
      .select()
      .from(restaurants)
      .where(eq(restaurants.id, order.restaurantId));

    const items = await db
      .select({
        orderItem: orderItems,
        menuItem: menuItems,
      })
      .from(orderItems)
      .innerJoin(menuItems, eq(orderItems.menuItemId, menuItems.id))
      .where(eq(orderItems.orderId, order.id));

    return {
      ...order,
      restaurant,
      orderItems: items.map(item => ({
        ...item.orderItem,
        menuItem: item.menuItem,
      })),
    };
  }

  async createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<OrderWithDetails> {
    const [newOrder] = await db.insert(orders).values(order).returning();

    const orderItemsWithOrderId = items.map(item => ({
      ...item,
      orderId: newOrder.id,
    }));

    await db.insert(orderItems).values(orderItemsWithOrderId);

    const createdOrder = await this.getOrder(newOrder.id);
    if (!createdOrder) {
      throw new Error("Failed to create order");
    }

    return createdOrder;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const [updatedOrder] = await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();

    return updatedOrder;
  }
}

export const storage = new DatabaseStorage();

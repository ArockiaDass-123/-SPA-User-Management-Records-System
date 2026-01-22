import { db } from "./db";
import { users, records, type User, type InsertUser, type RecordItem, type InsertRecord } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>; // For Admin

  getRecords(): Promise<RecordItem[]>;
  createRecord(record: InsertRecord): Promise<RecordItem>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async getRecords(): Promise<RecordItem[]> {
    return await db.select().from(records);
  }

  async createRecord(record: InsertRecord): Promise<RecordItem> {
    const [newRecord] = await db.insert(records).values(record).returning();
    return newRecord;
  }
}

export const storage = new DatabaseStorage();

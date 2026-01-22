import type { Express } from "express";
import type { Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup authentication (passport)
  setupAuth(app);

  // === Records API (Dummy Data) ===
  app.get(api.records.list.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).send();
    }

    const delayMs = req.query.delay ? parseInt(req.query.delay as string) : 0;

    // Simulate async processing delay
    if (delayMs > 0) {
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }

    const records = await storage.getRecords();
    res.json(records);
  });

  // === Admin API ===
  app.get(api.admin.users.list.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).send();
    }

    const user = req.user as any;
    if (user.role !== "Admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const users = await storage.getAllUsers();
    res.json(users);
  });

  await seedDatabase();

  return httpServer;
}

// Seed function to create initial users and data
export async function seedDatabase() {
  const users = await storage.getAllUsers();
  if (users.length === 0) {
    console.log("Seeding database...");
    
    // Create Admin
    await storage.createUser({
      username: "admin",
      password: "adminpassword", // In a real app, hash this!
      role: "Admin"
    });

    // Create General User
    await storage.createUser({
      username: "user",
      password: "userpassword",
      role: "General User"
    });

    // Create dummy records
    await storage.createRecord({ title: "Project Alpha", status: "Active", value: 85 });
    await storage.createRecord({ title: "Project Beta", status: "Pending", value: 42 });
    await storage.createRecord({ title: "Project Gamma", status: "Completed", value: 100 });
    await storage.createRecord({ title: "Project Delta", status: "Active", value: 67 });
    
    console.log("Database seeded!");
  }
}

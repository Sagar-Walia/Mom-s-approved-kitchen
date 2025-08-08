// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  menuItems;
  contacts;
  constructor() {
    this.menuItems = /* @__PURE__ */ new Map();
    this.contacts = /* @__PURE__ */ new Map();
    this.initializeMenuItems();
  }
  initializeMenuItems() {
    const defaultMenuItems = [
      // Main Menu Items
      {
        id: randomUUID(),
        name: "Chicken Masala",
        description: "Delight in our Chicken Masala, featuring tender chicken pieces simmered in a rich aromatic sauce infused with a symphony of traditional Indian spices.",
        price: 300,
        weight: "Box",
        image: "/attached_assets/Chichen Masala_1754638980431.jpg",
        category: "main"
      },
      {
        id: randomUUID(),
        name: "Matar Paneer",
        description: "A classic North Indian curry dish that combines tender paneer (Indian cottage cheese) and green peas (matar) in a creamy and rich gravy, flavored with aromatic spices for a delightful culinary experience.",
        price: 280,
        weight: "Box",
        image: "/attached_assets/Matar Paneer_1754638980431.jpg",
        category: "main"
      },
      {
        id: randomUUID(),
        name: "Yogurt Pepper Chicken",
        description: "Tender chicken pieces marinated in creamy yogurt, butter and perfectly spiced with freshly ground black pepper, creating a harmonious blend of brightness and warmth in every bite.",
        price: 320,
        weight: "Box",
        image: "/attached_assets/Yogurt Pepper Chicken_1754638980431.jpg",
        category: "main"
      },
      {
        id: randomUUID(),
        name: "Kadhai Paneer",
        description: "Kadhai Paneer is a flavorful Indian dish featuring succulent cubes of cottage cheese stir-fried with a blend of aromatic spices, bell peppers, and onions, served in a thick, flavorful tomato-based gravy, perfect for pairing with naan or steamed rice.",
        price: 300,
        weight: "Box",
        image: "/attached_assets/Kadhai Paneer_1754638980431.jpg",
        category: "main"
      },
      // Desserts
      {
        id: randomUUID(),
        name: "Fruit Cream",
        description: "A delectable dessert comprising a medley of fresh, seasonal fruits gently folded with velvety smooth cream, lightly sweetened to perfection, and served chilled for a refreshing and indulgent finish.",
        price: 330,
        weight: "500gm",
        image: "/attached_assets/fruit cream_1754638980431.jpg",
        category: "desserts"
      },
      {
        id: randomUUID(),
        name: "Gulab Jamun",
        description: "A classic Indian dessert, warm and luscious deep-fried dough balls soaked in a fragrant rose and cardamom-infused syrup, offering a melt-in-your-mouth sweetness that's perfect for satisfying your dessert cravings. Made with fresh Paneer and Khoya.",
        price: 320,
        weight: "500gm",
        image: "/attached_assets/Gulab Jamun_1754638980431.jpg",
        category: "desserts"
      },
      {
        id: randomUUID(),
        name: "Desi Kunafa",
        description: "A classic Middle Eastern dessert with an Indian twist made of fine shredded pastry, layered with Kesar Elaichi Rabdi, garnished with roasted Pista and Almond.",
        price: 70,
        weight: "Piece",
        image: "/attached_assets/Kunafa_1754638980431.jpg",
        category: "desserts"
      },
      {
        id: randomUUID(),
        name: "Choco-Walnut Fudge Cake",
        description: "Indulge in our Choco-Walnut Fudge, a decadent dessert crafted with rich, velvety chocolate and garnished with crunchy, toasted walnuts, creating a harmonious blend of textures and flavors.",
        price: 700,
        weight: "500gm",
        image: "/attached_assets/Choco Walnut Fudge_1754638980431.jpg",
        category: "desserts"
      },
      {
        id: randomUUID(),
        name: "Carrot Cake (Eggless)",
        description: "Delight in our moist and flavorful Carrot Cake, expertly prepared without eggs. Infused with the rich taste of grated carrots, aromatic spices, and a hint of vanilla.",
        price: 350,
        weight: "500gm",
        image: "/attached_assets/Carrot Cake (Eggless)_1754638980431.jpg",
        category: "desserts"
      },
      {
        id: randomUUID(),
        name: "Shahi Tukda",
        description: "A lavish Indian dessert made of crisp fried bread slices soaked in saffron-infused syrup, topped with Rabdi and coconut shredding.",
        price: 300,
        weight: "500gm",
        image: "/attached_assets/Shahi Tukda_1754638980431.jpg",
        category: "desserts"
      },
      {
        id: randomUUID(),
        name: "Butter Cake",
        description: "A moist and fluffy butter cake made with premium butter and fresh ingredients, offering a rich vanilla flavor that melts in your mouth with every bite.",
        price: 300,
        weight: "500gm",
        image: "/attached_assets/Butter Cake_1754638980431.jpg",
        category: "desserts"
      },
      // Freshly Made Items
      {
        id: randomUUID(),
        name: "Fresh Home-made Paneer",
        description: "Experience the delightful flavors of our 'Fresh Home-made Paneer,' crafted daily using traditional techniques to ensure superior taste and texture. Perfectly balanced for any palate.",
        price: 250,
        weight: "500gm",
        image: "/attached_assets/Paneer_1754638980431.jpg",
        category: "fresh"
      },
      {
        id: randomUUID(),
        name: "Moong Daal Atta Mathri",
        description: "A delightful crunchy snack crafted with a blend of moong dal flour and whole wheat flour, delicately seasoned with aromatic spices, and fried to perfection. This savory treat pairs wonderfully with tea.",
        price: 300,
        weight: "500gm",
        image: "/attached_assets/Moong Daal Atta Mathri_1754638980431.jpg",
        category: "fresh"
      },
      {
        id: randomUUID(),
        name: "Dryfruit Murmure Mixture",
        description: "A delightful blend of crisp murmure (puffed rice) combined with a medley of premium dry fruits, lightly spiced and perfectly roasted to create a harmonious snack that's both delicious and health-conscious.",
        price: 350,
        weight: "500gm",
        image: "/attached_assets/Dryfruit Murmure mixture_1754638980431.jpg",
        category: "fresh"
      },
      {
        id: randomUUID(),
        name: "Matthi",
        description: "Mathi, also known as mathri, is a popular Indian savory snack, often described as a crispy, fried cracker. It's typically made from a dough of flour and ghee then deep-fried until golden brown. Mathi is a common tea-time snack and is also enjoyed during festivals and special occasions.",
        price: 200,
        weight: "500gm",
        image: "/attached_assets/Matthi_1754638980431.jpg",
        category: "fresh"
      },
      {
        id: randomUUID(),
        name: "Namak Para",
        description: "Namak Para is a popular Indian savory snack similar to Mathri, but with an exciting twist - it's enhanced with tangy masala spices that give it a zesty, flavorful kick. These crispy, diamond-shaped treats are made from flour and ghee, then deep-fried until golden brown and seasoned with aromatic spice blends.",
        price: 200,
        weight: "500gm",
        image: "/attached_assets/Namak Paare_1754638980431.jpg",
        category: "fresh"
      }
    ];
    defaultMenuItems.forEach((item) => {
      this.menuItems.set(item.id, item);
    });
  }
  async getMenuItems() {
    return Array.from(this.menuItems.values());
  }
  async getMenuItemsByCategory(category) {
    return Array.from(this.menuItems.values()).filter((item) => item.category === category);
  }
  async getMenuItem(id) {
    return this.menuItems.get(id);
  }
  async createMenuItem(insertItem) {
    const id = randomUUID();
    const item = {
      weight: "Box",
      category: "main",
      ...insertItem,
      id
    };
    this.menuItems.set(id, item);
    return item;
  }
  async createContact(insertContact) {
    const id = randomUUID();
    const contact = {
      phone: null,
      ...insertContact,
      id,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.contacts.set(id, contact);
    return contact;
  }
  async getContacts() {
    return Array.from(this.contacts.values());
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var menuItems = pgTable("menu_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  // price in rupees
  weight: text("weight").notNull().default("500gm"),
  image: text("image").notNull(),
  category: text("category").notNull().default("main")
});
var contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message").notNull(),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`)
});
var insertMenuItemSchema = createInsertSchema(menuItems).omit({
  id: true
});
var insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true
});

// server/routes.ts
import { z } from "zod";
async function registerRoutes(app2) {
  app2.get("/api/menu-items", async (req, res) => {
    try {
      const items = await storage.getMenuItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch menu items" });
    }
  });
  app2.get("/api/menu-items/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const items = await storage.getMenuItemsByCategory(category);
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch menu items by category" });
    }
  });
  app2.post("/api/contacts", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      res.status(201).json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid contact data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create contact" });
      }
    }
  });
  app2.get("/menu-pdf", (req, res) => {
    res.redirect("https://mom-s-approved-kitchen-webs-54.created.app/menu-pdf");
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
import path3 from "path";
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use("/attached_assets", express2.static(path3.resolve(import.meta.dirname, "..", "attached_assets")));
app.use((req, res, next) => {
  const start = Date.now();
  const path4 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path4.startsWith("/api")) {
      let logLine = `${req.method} ${path4} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();

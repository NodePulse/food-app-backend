import { Client, Databases } from "node-appwrite";
import "dotenv/config";

const client = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1")
  .setProject(process.env.APPWRITE_PROJECT_ID || "")
  .setKey(process.env.APPWRITE_API_KEY || "");

const databases = new Databases(client);

const dbId = process.env.APPWRITE_DATABASE_ID || "";
const collectionsConfig = {
  users: process.env.APPWRITE_COLLECTION_USERS || "users",
  foods: process.env.APPWRITE_COLLECTION_FOODS || "foods",
  orders: process.env.APPWRITE_COLLECTION_ORDERS || "orders",
};

const createUsersCollection = async () => {
  try {
    console.log("Setting up users collection attributes...");

    // Add attributes to users collection
    const attributes = [
      { name: "email", type: "string", size: 255, required: true },
      { name: "name", type: "string", size: 255, required: true },
      { name: "passwordHash", type: "string", size: 255, required: true },
      { name: "createdAt", type: "string", size: 255, required: true },
      { name: "updatedAt", type: "string", size: 255, required: true },
    ];

    for (const attr of attributes) {
      try {
        if (attr.type === "string") {
          await databases.createStringAttribute(
            dbId,
            collectionsConfig.users,
            attr.name,
            attr.size,
            attr.required,
          );
          console.log(`✅ Added attribute: ${attr.name}`);
        }
      } catch (err: any) {
        if (err.code === 409) {
          console.log(`ℹ️  Attribute ${attr.name} already exists`);
        } else {
          console.error(`❌ Error adding attribute ${attr.name}:`, err.message);
        }
      }
    }

    console.log("✅ Users collection setup complete");
  } catch (err: any) {
    console.error("❌ Error setting up users collection:", err.message);
  }
};

const createFoodsCollection = async () => {
  try {
    console.log("\nSetting up foods collection attributes...");

    const attributes = [
      { name: "name", type: "string", size: 255, required: true },
      { name: "description", type: "string", size: 1000, required: true },
      { name: "price", type: "float", required: true },
      { name: "category", type: "string", size: 255, required: true },
      { name: "image", type: "string", size: 1000, required: false },
      { name: "available", type: "boolean", required: true },
      { name: "createdAt", type: "string", size: 255, required: true },
      { name: "updatedAt", type: "string", size: 255, required: true },
    ];

    for (const attr of attributes) {
      try {
        if (attr.type === "string") {
          await databases.createStringAttribute(
            dbId,
            collectionsConfig.foods,
            attr.name,
            attr.size as number,
            attr.required,
          );
        } else if (attr.type === "float") {
          await databases.createFloatAttribute(
            dbId,
            collectionsConfig.foods,
            attr.name,
            attr.required,
          );
        } else if (attr.type === "boolean") {
          await databases.createBooleanAttribute(
            dbId,
            collectionsConfig.foods,
            attr.name,
            attr.required,
          );
        }
        console.log(`✅ Added attribute: ${attr.name}`);
      } catch (err: any) {
        if (err.code === 409) {
          console.log(`ℹ️  Attribute ${attr.name} already exists`);
        } else {
          console.error(`❌ Error adding attribute ${attr.name}:`, err.message);
        }
      }
    }

    console.log("✅ Foods collection setup complete");
  } catch (err: any) {
    console.error("❌ Error setting up foods collection:", err.message);
  }
};

const createOrdersCollection = async () => {
  try {
    console.log("\nSetting up orders collection attributes...");

    const attributes = [
      { name: "userId", type: "string", size: 255, required: true },
      { name: "items", type: "string", size: 5000, required: true },
      { name: "totalAmount", type: "float", required: true },
      { name: "status", type: "string", size: 255, required: true },
      { name: "deliveryAddress", type: "string", size: 1000, required: true },
      { name: "createdAt", type: "string", size: 255, required: true },
      { name: "updatedAt", type: "string", size: 255, required: true },
    ];

    for (const attr of attributes) {
      try {
        if (attr.type === "string") {
          await databases.createStringAttribute(
            dbId,
            collectionsConfig.orders,
            attr.name,
            attr.size as number,
            attr.required,
          );
        } else if (attr.type === "float") {
          await databases.createFloatAttribute(
            dbId,
            collectionsConfig.orders,
            attr.name,
            attr.required,
          );
        }
        console.log(`✅ Added attribute: ${attr.name}`);
      } catch (err: any) {
        if (err.code === 409) {
          console.log(`ℹ️  Attribute ${attr.name} already exists`);
        } else {
          console.error(`❌ Error adding attribute ${attr.name}:`, err.message);
        }
      }
    }

    console.log("✅ Orders collection setup complete");
  } catch (err: any) {
    console.error("❌ Error setting up orders collection:", err.message);
  }
};

const initializeCollections = async () => {
  try {
    console.log("🔧 Starting Appwrite collections initialization...");
    console.log(
      `📦 Database ID: ${dbId}\n Collections: ${JSON.stringify(collectionsConfig, null, 2)}\n`,
    );

    await createUsersCollection();
    await createFoodsCollection();
    await createOrdersCollection();

    console.log("\n✅ All collections initialized successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Initialization failed:", err);
    process.exit(1);
  }
};

initializeCollections();

import { Client, Databases, Storage } from "node-appwrite";

// Initialize Appwrite Client with API Key authentication for server-side
const client: Client = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1")
  .setProject(process.env.APPWRITE_PROJECT_ID || "")
  .setKey(process.env.APPWRITE_API_KEY || "");

// Initialize Appwrite Services
const databases: Databases = new Databases(client);
const storage: Storage = new Storage(client);

export interface AppwriteConfig {
  projectId: string;
  databaseId: string;
  apiKey: string;
  endpoint: string;
  collections: {
    users: string;
    foods: string;
    orders: string;
    sessions: string;
  };
}

export const config: AppwriteConfig = {
  projectId: process.env.APPWRITE_PROJECT_ID || "",
  databaseId: process.env.APPWRITE_DATABASE_ID || "",
  apiKey: process.env.APPWRITE_API_KEY || "",
  endpoint: process.env.APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1",
  collections: {
    users: process.env.APPWRITE_COLLECTION_USERS || "users",
    foods: process.env.APPWRITE_COLLECTION_FOODS || "food",
    orders: process.env.APPWRITE_COLLECTION_ORDERS || "orders",
    sessions: process.env.APPWRITE_COLLECTION_SESSIONS || "sessions",
  },
};

export { client, databases, storage };

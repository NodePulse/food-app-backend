import { databases, config } from "../config/appwrite";
import { Query } from "node-appwrite";

export const createUser = async (payload: any) => {
  return await databases.createDocument(
    config.databaseId,
    config.collections.users,
    "unique()",
    payload,
  );
};

export const getUserByEmail = async (email: string) => {
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.users,
    [Query.equal("email", email)],
  );
  return result.documents.length > 0 ? result.documents[0] : null;
};

export const getUserById = async (id: string) => {
  try {
    return await databases.getDocument(
      config.databaseId,
      config.collections.users,
      id,
    );
  } catch (err) {
    return null;
  }
};

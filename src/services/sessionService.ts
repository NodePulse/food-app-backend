import { databases, config } from "../config/appwrite";
import { ID, Query } from "node-appwrite";
import crypto from "crypto";

export interface SessionRecord {
  $id: string;
  token: string;
  userId: string;
  expiresAt: string;
  createdAt: string;
}

export const createSession = async (
  userId: string,
  ttlSeconds = 60 * 60 * 24 * 7,
) => {
  const token = crypto.randomBytes(32).toString("hex");
  const now = new Date();
  const expiresAt = new Date(now.getTime() + ttlSeconds * 1000).toISOString();

  const payload = {
    token,
    userId,
    expiresAt,
    createdAt: now.toISOString(),
  } as any;

  const doc = await databases.createDocument(
    config.databaseId,
    config.collections.sessions,
    ID.unique(),
    payload,
  );

  const session: SessionRecord = {
    $id: (doc as any).$id,
    token: (doc as any).token,
    userId: (doc as any).userId,
    expiresAt: (doc as any).expiresAt,
    createdAt: (doc as any).createdAt,
  };

  return { token, session } as { token: string; session: SessionRecord };
};

export const getSessionByToken = async (token: string) => {
  const result = await databases.listDocuments(
    config.databaseId,
    config.collections.sessions,
    [Query.equal("token", token)],
  );
  if (result.documents.length === 0) return null;
  const doc = result.documents[0] as any;
  const session: SessionRecord = {
    $id: doc.$id,
    token: doc.token,
    userId: doc.userId,
    expiresAt: doc.expiresAt,
    createdAt: doc.createdAt,
  };
  return session;
};

export const deleteSessionById = async (id: string) => {
  try {
    return await databases.deleteDocument(
      config.databaseId,
      config.collections.sessions,
      id,
    );
  } catch (err) {
    return null;
  }
};

export default { createSession, getSessionByToken, deleteSessionById };

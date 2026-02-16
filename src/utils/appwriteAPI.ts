import { config } from "../config/appwrite";

export const appwriteAPI = async (
  method: "GET" | "POST" | "PUT" | "DELETE",
  path: string,
  body?: any,
) => {
  const url = `${config.endpoint}${path}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Appwrite-Project": config.projectId,
    "X-Appwrite-Key": config.apiKey,
  };

  const options: RequestInit = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(url, options);
  const data = (await res.json()) as any;

  if (!res.ok) {
    throw new Error(data.message || "Appwrite API error");
  }

  return data;
};

import { databases, config } from "../config/appwrite";
import { Query, ID } from "node-appwrite";

/**
 * Food Service
 * Handles all food-related database operations
 */

export const createFood = async (payload: any) => {
  return await databases.createDocument(
    config.databaseId,
    config.collections.foods,
    ID.unique(),
    payload,
  );
};

export const getFoodById = async (foodId: string) => {
  return await databases.getDocument(
    config.databaseId,
    config.collections.foods,
    foodId,
  );
};

export const getFoodsByRestaurant = async (
  restaurantId: string,
  limit = 20,
  offset = 0,
) => {
  return await databases.listDocuments(
    config.databaseId,
    config.collections.foods,
    [Query.equal("restaurantId", restaurantId)],
  );
};

export const getFoodsByCategory = async (
  categoryId: string,
  limit = 20,
  offset = 0,
) => {
  return await databases.listDocuments(
    config.databaseId,
    config.collections.foods,
    [Query.equal("categoryId", categoryId)],
  );
};

export const searchFoods = async (
  searchQuery: string,
  limit = 20,
  offset = 0,
) => {
  return await databases.listDocuments(
    config.databaseId,
    config.collections.foods,
    [Query.search("name", searchQuery), Query.equal("isAvailable", true)],
  );
};

export const getAllFoods = async (limit = 20, offset = 0) => {
  return await databases.listDocuments(
    config.databaseId,
    config.collections.foods,
    [Query.equal("isAvailable", true)],
  );
};

export const updateFood = async (foodId: string, payload: any) => {
  return await databases.updateDocument(
    config.databaseId,
    config.collections.foods,
    foodId,
    payload,
  );
};

export const deleteFood = async (foodId: string) => {
  return await databases.deleteDocument(
    config.databaseId,
    config.collections.foods,
    foodId,
  );
};

export const getFoodsByPrice = async (
  minPrice: number,
  maxPrice: number,
  limit = 20,
  offset = 0,
) => {
  return await databases.listDocuments(
    config.databaseId,
    config.collections.foods,
    [
      Query.greaterThanEqual("price", minPrice),
      Query.lessThanEqual("price", maxPrice),
    ],
  );
};

export const getFoodsByRating = async (
  minRating: number,
  limit = 20,
  offset = 0,
) => {
  return await databases.listDocuments(
    config.databaseId,
    config.collections.foods,
    [Query.greaterThanEqual("rating", minRating)],
  );
};

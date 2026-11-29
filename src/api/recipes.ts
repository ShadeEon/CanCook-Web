import { keepPreviousData, queryOptions } from "@tanstack/react-query";

const BASE_URL = "https://dummyjson.com";
export const PAGE_SIZE = 12;

export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
}

export interface RecipeList {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

export class ApiError extends Error {
  status: number;

  constructor(status: number) {
    super(`Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, { signal });
  if (!response.ok) throw new ApiError(response.status);
  return response.json() as Promise<T>;
}

export function recipeListQuery(search: string, page: number) {
  return queryOptions({
    queryKey: ["recipes", "list", { search, page }],
    queryFn: ({ signal }) => {
      const params = new URLSearchParams({
        limit: String(PAGE_SIZE),
        skip: String((page - 1) * PAGE_SIZE),
      });
      if (search) params.set("q", search);
      const path = search ? "/recipes/search" : "/recipes";
      return request<RecipeList>(`${path}?${params}`, signal);
    },
    // Keeps the current page on screen while the next one loads
    placeholderData: keepPreviousData,
  });
}

// limit=0 returns every recipe
export const allRecipesQuery = queryOptions({
  queryKey: ["recipes", "all"],
  queryFn: ({ signal }) => request<RecipeList>("/recipes?limit=0", signal),
});

export function recipeDetailQuery(id: string) {
  return queryOptions({
    queryKey: ["recipes", "detail", id],
    queryFn: ({ signal }) =>
      request<Recipe>(`/recipes/${encodeURIComponent(id)}`, signal),
  });
}

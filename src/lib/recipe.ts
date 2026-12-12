import type { Recipe } from "../api/recipes.ts";

export const totalTime = (recipe: Recipe) =>
  recipe.prepTimeMinutes + recipe.cookTimeMinutes;

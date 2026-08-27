const SPOONACULAR_API_KEY = 'dd516f0fa8954163b81e6082895d2a79';
const BASE_URL = 'https://api.spoonacular.com';

export interface SpoonacularRecipe {
  id: number;
  title: string;
  image: string;
  summary?: string;
  readyInMinutes?: number;
  servings?: number;
  vegetarian?: boolean;
  vegan?: boolean;
  glutenFree?: boolean;
  dairyFree?: boolean;
  veryPopular?: boolean;
  healthScore?: number;
  pricePerServing?: number;
  extendedIngredients?: { original: string; name: string }[];
  nutrition?: {
    nutrients: { name: string; amount: number; unit: string }[];
  };
}

export async function searchSpoonacularRecipes(query: string, number: number = 8): Promise<SpoonacularRecipe[]> {
  try {
    const res = await fetch(
      `${BASE_URL}/recipes/complexSearch?apiKey=${SPOONACULAR_API_KEY}&query=${encodeURIComponent(
        query
      )}&number=${number}&addRecipeInformation=true&addRecipeNutrition=true`
    );
    if (!res.ok) throw new Error('Spoonacular API request failed');
    const data = await res.json();
    return data.results || [];
  } catch (error) {
    console.error('Error in searchSpoonacularRecipes:', error);
    return [];
  }
}

export async function getSpoonacularRecipeDetails(id: number): Promise<SpoonacularRecipe | null> {
  try {
    const res = await fetch(
      `${BASE_URL}/recipes/${id}/information?apiKey=${SPOONACULAR_API_KEY}&includeNutrition=true`
    );
    if (!res.ok) throw new Error('Spoonacular API details failed');
    return await res.json();
  } catch (error) {
    console.error('Error in getSpoonacularRecipeDetails:', error);
    return null;
  }
}

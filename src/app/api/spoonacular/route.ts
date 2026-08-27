import { NextResponse } from 'next/server';
import { searchSpoonacularRecipes, getSpoonacularRecipeDetails } from '@/lib/spoonacular';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query') || 'biriyani';
    const number = parseInt(searchParams.get('number') || '8');

    const recipes = await searchSpoonacularRecipes(query, number);

    const formatted = recipes.map((r) => {
      const nutrients = r.nutrition?.nutrients || [];
      const cal = nutrients.find((n) => n.name === 'Calories')?.amount || 450;
      const protein = nutrients.find((n) => n.name === 'Protein')?.amount || 25;
      const carbs = nutrients.find((n) => n.name === 'Carbohydrates')?.amount || 40;
      const fat = nutrients.find((n) => n.name === 'Fat')?.amount || 15;

      const ingredients = r.extendedIngredients?.map((i) => i.name) || ['Spices', 'Herbs'];

      let dietaryType = 'NON_VEG';
      if (r.vegan) dietaryType = 'VEGAN';
      else if (r.vegetarian) dietaryType = 'VEG';

      return {
        spoonacularId: r.id,
        name: r.title,
        description: r.summary ? r.summary.replace(/<[^>]*>?/gm, '').slice(0, 180) + '...' : 'Delicious chef crafted recipe.',
        image: r.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80',
        price: Math.round((r.pricePerServing ? r.pricePerServing / 100 : 220) * 1.5),
        calories: Math.round(cal),
        protein: `${Math.round(protein)}g`,
        carbs: `${Math.round(carbs)}g`,
        fat: `${Math.round(fat)}g`,
        ingredients,
        allergens: r.glutenFree ? [] : ['Gluten'],
        dietaryType,
        preparationTime: `${r.readyInMinutes || 20} min`,
        tags: r.veryPopular ? ['Bestseller', 'Popular'] : ['Chef Special'],
      };
    });

    return NextResponse.json({ success: true, data: formatted });
  } catch (error) {
    console.error('Failed to query Spoonacular API:', error);
    return NextResponse.json({ success: false, error: 'Failed to query Spoonacular API' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, categoryId, price, image, ingredients, allergens, tags, dietaryType, calories, protein, carbs, fat, preparationTime } = body;

    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const newItem = await prisma.foodItem.create({
      data: {
        name,
        slug,
        description: description || '',
        categoryId: categoryId || (await prisma.category.findFirst())?.id || '',
        price: parseFloat(price) || 220,
        image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80',
        ingredients: JSON.stringify(ingredients || []),
        allergens: JSON.stringify(allergens || []),
        tags: JSON.stringify(tags || ['Imported Recipe']),
        dietaryType: dietaryType || 'NON_VEG',
        spiceLevel: 'MEDIUM',
        preparationTime: preparationTime || '20 min',
        calories: calories ? parseInt(calories) : 450,
        protein: protein || '25g',
        carbs: carbs || '40g',
        fat: fat || '15g',
        isPopular: true,
        isAvailable: true,
      },
    });

    return NextResponse.json({ success: true, data: newItem, message: `Dish '${name}' imported to menu!` });
  } catch (error) {
    console.error('Failed to import Spoonacular dish:', error);
    return NextResponse.json({ success: false, error: 'Failed to import dish' }, { status: 500 });
  }
}

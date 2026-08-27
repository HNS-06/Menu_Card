import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { parseJsonField } from '@/lib/utils';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const categorySlug = searchParams.get('category') || '';
    const dietaryType = searchParams.get('dietaryType'); // VEG, NON_VEG, VEGAN
    const spiceLevel = searchParams.get('spiceLevel'); // MILD, MEDIUM, HOT, NONE
    const minPrice = parseFloat(searchParams.get('minPrice') || '0');
    const maxPrice = parseFloat(searchParams.get('maxPrice') || '10000');
    const availableOnly = searchParams.get('availableOnly') === 'true';
    const isPopular = searchParams.get('isPopular') === 'true';
    const isFeatured = searchParams.get('isFeatured') === 'true';

    const where: any = {
      price: {
        gte: minPrice,
        lte: maxPrice,
      },
    };

    if (availableOnly) where.isAvailable = true;
    if (isPopular) where.isPopular = true;
    if (isFeatured) where.isFeatured = true;
    if (dietaryType) where.dietaryType = dietaryType;
    if (spiceLevel) where.spiceLevel = spiceLevel;

    if (categorySlug && categorySlug !== 'all') {
      const cat = await prisma.category.findUnique({
        where: { slug: categorySlug },
      });
      if (cat) where.categoryId = cat.id;
    }

    let items = await prisma.foodItem.findMany({
      where,
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
    });

    // In-memory filter for search query across name, description, ingredients, tags, allergens
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      items = items.filter((item) => {
        const nameMatch = item.name.toLowerCase().includes(q);
        const descMatch = item.description.toLowerCase().includes(q);
        const catMatch = item.category?.name.toLowerCase().includes(q);

        const ingredients: string[] = parseJsonField(item.ingredients, []);
        const tags: string[] = parseJsonField(item.tags, []);
        const allergens: string[] = parseJsonField(item.allergens, []);

        const ingMatch = ingredients.some((i) => i.toLowerCase().includes(q));
        const tagMatch = tags.some((t) => t.toLowerCase().includes(q));
        const algMatch = allergens.some((a) => a.toLowerCase().includes(q));

        return nameMatch || descMatch || catMatch || ingMatch || tagMatch || algMatch;
      });
    }

    const formattedItems = items.map((item) => ({
      ...item,
      variants: parseJsonField(item.variants, []),
      addons: parseJsonField(item.addons, []),
      ingredients: parseJsonField(item.ingredients, []),
      allergens: parseJsonField(item.allergens, []),
      tags: parseJsonField(item.tags, []),
    }));

    return NextResponse.json({ success: true, data: formattedItems });
  } catch (error) {
    console.error('Failed to fetch food items:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch food items' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      categoryId,
      price,
      image,
      variants,
      addons,
      ingredients,
      allergens,
      tags,
      spiceLevel,
      dietaryType,
      preparationTime,
      calories,
      isPopular,
      isFeatured,
      isAvailable,
    } = body;

    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const newItem = await prisma.foodItem.create({
      data: {
        name,
        slug,
        description: description || '',
        categoryId,
        price: parseFloat(price) || 0,
        image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80',
        variants: JSON.stringify(variants || []),
        addons: JSON.stringify(addons || []),
        ingredients: JSON.stringify(ingredients || []),
        allergens: JSON.stringify(allergens || []),
        tags: JSON.stringify(tags || []),
        spiceLevel: spiceLevel || 'MEDIUM',
        dietaryType: dietaryType || 'NON_VEG',
        preparationTime: preparationTime || '15-20 min',
        calories: calories ? parseInt(calories) : null,
        isPopular: !!isPopular,
        isFeatured: !!isFeatured,
        isAvailable: isAvailable !== undefined ? !!isAvailable : true,
      },
    });

    return NextResponse.json({ success: true, data: newItem });
  } catch (error) {
    console.error('Failed to create food item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create food item' },
      { status: 500 }
    );
  }
}

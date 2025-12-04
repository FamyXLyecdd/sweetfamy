import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Category from '@/models/Category';

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const includeInactive = searchParams.get('includeInactive');

    const query: any = {};

    if (includeInactive !== 'true') {
      query.isActive = true;
    }

    if (category) {
      // Get category and its children
      const cat = await Category.findOne({ slug: category });
      if (cat) {
        const childCategories = await Category.find({ parent: cat._id });
        const categoryIds = [cat._id, ...childCategories.map(c => c._id)];
        query.category = { $in: categoryIds };
      }
    }

    if (featured === 'true') {
      query.isFeatured = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(query),
    ]);

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const body = await req.json();
    const {
      name,
      description,
      shortDescription,
      price,
      originalPrice,
      category,
      image,
      images,
      stock,
      stockType,
      digitalContent,
      deliveryType,
      minQuantity,
      maxQuantity,
      isActive,
      isFeatured,
      smmService,
      metadata,
    } = body;

    if (!name || !description || price === undefined || !category) {
      return NextResponse.json(
        { error: 'Name, description, price, and category are required' },
        { status: 400 }
      );
    }

    // Generate slug
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    // Make slug unique
    let finalSlug = slug;
    let counter = 1;
    while (await Product.findOne({ slug: finalSlug })) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    const product = await Product.create({
      name,
      slug: finalSlug,
      description,
      shortDescription: shortDescription || '',
      price,
      originalPrice: originalPrice || null,
      category,
      image: image || '',
      images: images || [],
      stock: stock ?? -1,
      stockType: stockType || 'unlimited',
      digitalContent: digitalContent || '',
      deliveryType: deliveryType || 'manual',
      minQuantity: minQuantity || 1,
      maxQuantity: maxQuantity || 100,
      isActive: isActive !== false,
      isFeatured: isFeatured || false,
      smmService: smmService || null,
      metadata: metadata || {},
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

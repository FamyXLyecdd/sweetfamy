import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    const product = await Product.findById(params.id).populate('category', 'name slug');

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    const body = await req.json();
    const product = await Product.findById(params.id);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Update fields
    const updateFields = [
      'name', 'description', 'shortDescription', 'price', 'originalPrice',
      'category', 'image', 'images', 'stock', 'stockType', 'digitalContent',
      'deliveryType', 'minQuantity', 'maxQuantity', 'isActive', 'isFeatured',
      'smmService', 'metadata'
    ];

    for (const field of updateFields) {
      if (body[field] !== undefined) {
        (product as any)[field] = body[field];
      }
    }

    // Update slug if name changed
    if (body.name && body.name !== product.name) {
      let slug = body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      let finalSlug = slug;
      let counter = 1;
      while (await Product.findOne({ slug: finalSlug, _id: { $ne: params.id } })) {
        finalSlug = `${slug}-${counter}`;
        counter++;
      }
      product.slug = finalSlug;
    }

    await product.save();

    return NextResponse.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    const product = await Product.findById(params.id);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    await product.deleteOne();

    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

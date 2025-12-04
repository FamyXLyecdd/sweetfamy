import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import User from '@/models/User';
import Transaction from '@/models/Transaction';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const status = searchParams.get('status');

    const query: any = {};

    // Regular users can only see their own orders
    if (session.user.role !== 'admin') {
      query.user = session.user.id;
    }

    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find(query)
        .populate('user', 'username email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Order.countDocuments(query),
    ]);

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { items, notes } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'No items in order' },
        { status: 400 }
      );
    }

    // Get user and verify balance
    const user = await User.findById(session.user.id);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Calculate total and validate products
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product || !product.isActive) {
        return NextResponse.json(
          { error: `Product not found or inactive: ${item.productId}` },
          { status: 400 }
        );
      }

      if (product.stockType === 'limited' && product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        );
      }

      if (item.quantity < product.minQuantity || item.quantity > product.maxQuantity) {
        return NextResponse.json(
          { error: `Invalid quantity for ${product.name}` },
          { status: 400 }
        );
      }

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        product: product._id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal,
      });
    }

    // Check user balance
    if (user.balance < totalAmount) {
      return NextResponse.json(
        { error: 'Insufficient balance. Please add funds to your wallet.' },
        { status: 400 }
      );
    }

    // Create order
    const order = new Order({
      user: user._id,
      items: orderItems,
      totalAmount,
      status: 'pending',
      paymentStatus: 'paid',
      notes: notes || '',
    });

    await order.save();

    // Deduct balance
    const balanceBefore = user.balance;
    user.balance -= totalAmount;
    await user.save();

    // Create transaction record
    await Transaction.create({
      user: user._id,
      type: 'purchase',
      amount: -totalAmount,
      balanceBefore,
      balanceAfter: user.balance,
      description: `Order #${order.orderNumber}`,
      reference: order._id,
      referenceModel: 'Order',
    });

    // Update product stock
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product && product.stockType === 'limited') {
        product.stock -= item.quantity;
        product.salesCount += item.quantity;
        await product.save();
      } else if (product) {
        product.salesCount += item.quantity;
        await product.save();
      }
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

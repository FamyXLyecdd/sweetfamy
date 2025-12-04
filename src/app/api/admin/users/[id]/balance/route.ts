import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Transaction from '@/models/Transaction';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const user = await User.findById(params.id);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { amount } = await req.json();

    if (typeof amount !== 'number') {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    const balanceBefore = user.balance;
    const newBalance = user.balance + amount;

    if (newBalance < 0) {
      return NextResponse.json(
        { error: 'Resulting balance cannot be negative' },
        { status: 400 }
      );
    }

    user.balance = newBalance;
    await user.save();

    // Create transaction record
    await Transaction.create({
      user: user._id,
      type: amount >= 0 ? 'admin_add' : 'admin_remove',
      amount,
      balanceBefore,
      balanceAfter: newBalance,
      description: `Admin balance adjustment by ${session.user.name}`,
    });

    return NextResponse.json({
      message: 'Balance updated successfully',
      balance: user.balance,
    });
  } catch (error) {
    console.error('Adjust balance error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

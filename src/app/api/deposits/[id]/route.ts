import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Deposit from '@/models/Deposit';
import Transaction from '@/models/Transaction';
import mongoose from 'mongoose';

// Process deposit (approve/reject) - Admin only
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const deposit = await Deposit.findById(params.id);

    if (!deposit) {
      return NextResponse.json({ error: 'Deposit not found' }, { status: 404 });
    }

    if (deposit.status !== 'pending') {
      return NextResponse.json(
        { error: 'Deposit has already been processed' },
        { status: 400 }
      );
    }

    const { action, adminNotes } = await req.json();

    if (!action || !['approve', 'reject'].includes(action)) {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      );
    }

    if (action === 'approve') {
      // Add balance to user
      const user = await User.findById(deposit.user);
      
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      const balanceBefore = user.balance;
      user.balance += deposit.amount;
      await user.save();

      // Create transaction record
      await Transaction.create({
        user: user._id,
        type: 'deposit',
        amount: deposit.amount,
        balanceBefore,
        balanceAfter: user.balance,
        description: `Deposit via ${deposit.method}`,
        reference: deposit._id,
        referenceModel: 'Deposit',
      });

      deposit.status = 'approved';
    } else {
      deposit.status = 'rejected';
    }

    deposit.adminNotes = adminNotes || '';
    deposit.processedBy = new mongoose.Types.ObjectId(session.user.id);
    deposit.processedAt = new Date();

    await deposit.save();

    return NextResponse.json(deposit);
  } catch (error) {
    console.error('Process deposit error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

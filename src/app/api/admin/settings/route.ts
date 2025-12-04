import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import SiteSettings from '@/models/SiteSettings';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    let settings = await SiteSettings.findOne();

    if (!settings) {
      settings = await SiteSettings.create({
        siteName: 'FAMY.TECH',
        siteDescription: 'Premium Digital Marketplace',
        currency: 'USD',
        minDeposit: 1,
        maxDeposit: 1000,
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error('Settings fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const data = await req.json();

    await dbConnect();

    const settings = await SiteSettings.findOneAndUpdate(
      {},
      {
        $set: {
          siteName: data.siteName,
          siteDescription: data.siteDescription,
          siteLogo: data.siteLogo,
          primaryColor: data.primaryColor,
          secondaryColor: data.secondaryColor,
          accentColor: data.accentColor,
          currency: data.currency,
          minDeposit: data.minDeposit,
          maxDeposit: data.maxDeposit,
          paymentMethods: data.paymentMethods,
          supportEmail: data.supportEmail,
          discordLink: data.discordLink,
          telegramLink: data.telegramLink,
          announcementText: data.announcementText,
          announcementEnabled: data.announcementEnabled,
          maintenanceMode: data.maintenanceMode,
        },
      },
      { new: true, upsert: true }
    );

    return NextResponse.json(settings);
  } catch (error) {
    console.error('Settings update error:', error);
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    );
  }
}

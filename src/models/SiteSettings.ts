import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISiteSettings extends Document {
  _id: mongoose.Types.ObjectId;
  siteName: string;
  siteDescription: string;
  siteLogo?: string;
  currency: string;
  currencySymbol: string;
  minDeposit: number;
  maxDeposit: number;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  paymentMethods: {
    name: string;
    instructions: string;
    details: string;
    isActive: boolean;
  }[];
  socialLinks: {
    discord?: string;
    telegram?: string;
    twitter?: string;
  };
  announcementBanner?: {
    text: string;
    isActive: boolean;
    type: 'info' | 'warning' | 'success';
  };
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    siteName: {
      type: String,
      default: 'Famy.Tech',
    },
    siteDescription: {
      type: String,
      default: 'Your premium digital marketplace',
    },
    siteLogo: {
      type: String,
      default: '',
    },
    currency: {
      type: String,
      default: 'USD',
    },
    currencySymbol: {
      type: String,
      default: '$',
    },
    minDeposit: {
      type: Number,
      default: 1,
    },
    maxDeposit: {
      type: Number,
      default: 10000,
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
    maintenanceMessage: {
      type: String,
      default: 'We are currently under maintenance. Please check back later.',
    },
    paymentMethods: [{
      name: String,
      instructions: String,
      details: String,
      isActive: Boolean,
    }],
    socialLinks: {
      discord: String,
      telegram: String,
      twitter: String,
    },
    announcementBanner: {
      text: String,
      isActive: Boolean,
      type: {
        type: String,
        enum: ['info', 'warning', 'success'],
        default: 'info',
      },
    },
  },
  {
    timestamps: true,
  }
);

const SiteSettings: Model<ISiteSettings> = mongoose.models.SiteSettings || mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);

export default SiteSettings;

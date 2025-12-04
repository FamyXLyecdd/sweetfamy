import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  category: mongoose.Types.ObjectId;
  image?: string;
  images?: string[];
  stock: number;
  stockType: 'unlimited' | 'limited' | 'digital';
  digitalContent?: string;
  deliveryType: 'instant' | 'manual' | 'api';
  minQuantity: number;
  maxQuantity: number;
  isActive: boolean;
  isFeatured: boolean;
  smmService?: {
    serviceId: string;
    apiProvider: string;
    minOrder: number;
    maxOrder: number;
  };
  metadata?: Record<string, any>;
  salesCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    image: {
      type: String,
      default: '',
    },
    images: [{
      type: String,
    }],
    stock: {
      type: Number,
      default: -1, // -1 means unlimited
    },
    stockType: {
      type: String,
      enum: ['unlimited', 'limited', 'digital'],
      default: 'unlimited',
    },
    digitalContent: {
      type: String,
      default: '',
    },
    deliveryType: {
      type: String,
      enum: ['instant', 'manual', 'api'],
      default: 'manual',
    },
    minQuantity: {
      type: Number,
      default: 1,
    },
    maxQuantity: {
      type: Number,
      default: 100,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    smmService: {
      serviceId: String,
      apiProvider: String,
      minOrder: Number,
      maxOrder: Number,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
    salesCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;

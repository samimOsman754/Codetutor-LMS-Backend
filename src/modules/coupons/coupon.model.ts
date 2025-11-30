import { Schema, model, Types, Document } from "mongoose";

export interface Coupon extends Document {
  code: string;
  discountValue: number;
  appliesTo: "all" | Types.ObjectId;
  expiresAt?: Date;
  isActive: boolean;
  usageLimit?: number;
  usageCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const couponSchema = new Schema<Coupon>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    discountValue: { type: Number, required: true, min: 1, max: 100 },
    appliesTo: {
      type: Schema.Types.Mixed, // Can be "all" or ObjectId
      required: true,
      default: "all",
    },
    expiresAt: { type: Date },
    isActive: { type: Boolean, default: true },
    usageLimit: { type: Number },
    usageCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Indexes
couponSchema.index({ code: 1 }, { unique: true });
couponSchema.index({ isActive: 1 });
couponSchema.index({ expiresAt: 1 });

export const CouponModel = model<Coupon>("coupons", couponSchema);

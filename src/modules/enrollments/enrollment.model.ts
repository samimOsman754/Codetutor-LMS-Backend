import { Schema, model, Types, Document } from "mongoose";

export interface Enrollment extends Document {
  student: Types.ObjectId;
  course: Types.ObjectId;
  coupon?: Types.ObjectId;
  enrollmentDate: Date;
  amountPaid: number;
  paymentStatus: "pending" | "free" | "paid";
  stripeSessionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const enrollmentSchema = new Schema<Enrollment>(
  {
    student: { type: Schema.Types.ObjectId, ref: "users", required: true },
    course: { type: Schema.Types.ObjectId, ref: "courses", required: true },
    coupon: { type: Schema.Types.ObjectId, ref: "coupons" },
    enrollmentDate: { type: Date, default: Date.now },
    amountPaid: { type: Number, required: true, min: 0 },
    paymentStatus: {
      type: String,
      enum: ["pending", "free", "paid"],
      required: true,
      default: "paid",
    },
    stripeSessionId: { type: String },
  },
  { timestamps: true }
);

// Indexes
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });
enrollmentSchema.index({ student: 1, enrollmentDate: -1 });
enrollmentSchema.index({ course: 1, enrollmentDate: -1 });
enrollmentSchema.index({ paymentStatus: 1, enrollmentDate: -1 });

export const EnrollmentModel = model<Enrollment>(
  "enrollments",
  enrollmentSchema
);

import { Schema, model, Types, Document } from "mongoose";

export interface Review extends Document {
  course: Types.ObjectId;
  user: Types.ObjectId;
  rating: number;
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
}

const reviewSchema = new Schema<Review>(
  {
    course: {
      type: Schema.Types.ObjectId,
      ref: "courses",
      required: true,
      index: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
      index: true,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true },
  },
  { timestamps: true }
);

// Indexes for optimized queries
reviewSchema.index({ course: 1 });
reviewSchema.index({ user: 1 });

export const ReviewModel = model<Review>("reviews", reviewSchema);

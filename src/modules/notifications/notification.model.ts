import { Schema, model, Types, Document } from "mongoose";

export interface Notification extends Document {
  user: Types.ObjectId;
  type:
    | "course_update"
    | "new_review"
    | "quiz_grade"
    | "announcement"
    | "enrollment"
    | "course_completion"
    | "certificate_earned"
    | "payment_success"
    | "payment_failed";
  message: string;
  isRead: boolean;
  relatedEntityId?: Types.ObjectId;
  priority: "high" | "normal" | "low";
  archived: boolean;
  title?: string;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<Notification>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: [
        "course_update",
        "new_review",
        "quiz_grade",
        "announcement",
        "enrollment",
        "course_completion",
        "certificate_earned",
        "payment_success",
        "payment_failed",
      ],
      required: true,
    },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    relatedEntityId: { type: Schema.Types.ObjectId },
    priority: {
      type: String,
      enum: ["high", "normal", "low"],
      default: "normal",
    },
    archived: { type: Boolean, default: false },
    title: { type: String, trim: true },
  },
  { timestamps: true }
);

// Indexes for optimized querying
notificationSchema.index({ user: 1, isRead: 1 });
notificationSchema.index({ user: 1, archived: 1 });
notificationSchema.index({ user: 1, priority: 1 });
notificationSchema.index({ relatedEntityId: 1 });
notificationSchema.index({ type: 1, createdAt: -1 });

export const NotificationModel = model<Notification>(
  "notifications",
  notificationSchema
);

import { Schema, model, Types, Document } from "mongoose";

export interface Certificate extends Document {
  user: Types.ObjectId;
  course: Types.ObjectId;
  issueDate: Date;
  certificateId: string;
  downloadUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

const certificateSchema = new Schema<Certificate>(
  {
    user: { type: Schema.Types.ObjectId, ref: "users", required: true },
    course: { type: Schema.Types.ObjectId, ref: "courses", required: true },
    issueDate: { type: Date, required: true, default: Date.now },
    certificateId: { type: String, required: true, unique: true, trim: true },
    downloadUrl: { type: String, required: true },
  },
  { timestamps: true }
);

// Ensure one certificate per user per course
certificateSchema.index({ user: 1, course: 1 }, { unique: true });

export const CertificateModel = model<Certificate>(
  "certificates",
  certificateSchema
);

import { Schema, model, Types, Document } from "mongoose";

interface Answer {
  user: Types.ObjectId;
  text: string;
  isInstructorAnswer: boolean;
  createdAt: Date;
}

export interface Discussion extends Document {
  user: Types.ObjectId;
  lecture: Types.ObjectId;
  course: Types.ObjectId;
  question: string;
  answers: Answer[];
  createdAt: Date;
  updatedAt: Date;
}

const answerSchema = new Schema<Answer>(
  {
    user: { type: Schema.Types.ObjectId, ref: "users", required: true },
    text: { type: String, required: true },
    isInstructorAnswer: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const discussionSchema = new Schema<Discussion>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
      index: true,
    },
    lecture: {
      type: Schema.Types.ObjectId,
      ref: "lectures",
      required: true,
      index: true,
    },
    course: { type: Schema.Types.ObjectId, ref: "courses", required: true },
    question: { type: String, required: true, trim: true },
    answers: { type: [answerSchema], default: [] },
  },
  { timestamps: true }
);

// Indexes for efficient lookups
discussionSchema.index({ lecture: 1 });
discussionSchema.index({ user: 1 });

export const DiscussionModel = model<Discussion>(
  "discussions",
  discussionSchema
);

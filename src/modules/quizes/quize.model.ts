import mongoose, { Schema, model, Document } from "mongoose";

interface IQuestion {
  questionText: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface IQuiz extends Document {
  course: mongoose.Types.ObjectId;
  chapter: mongoose.Types.ObjectId;
  title: string;
  order: number;
  questions: IQuestion[];
  createdAt: Date;
  updatedAt: Date;
}

const questionSchema = new Schema<IQuestion>(
  {
    questionText: { type: String, required: true },
    options: { type: [String], required: true },
    correctAnswer: { type: Number, required: true },
    explanation: { type: String },
  },
  { _id: false }
);

const quizSchema = new Schema<IQuiz>(
  {
    course: {
      type: Schema.Types.ObjectId,
      ref: "courses",
      required: true,
      index: true,
    },
    chapter: {
      type: Schema.Types.ObjectId,
      ref: "chapters",
      required: true,
      index: true,
    },
    title: { type: String, required: true, text: true },
    order: { type: Number, required: true },
    questions: { type: [questionSchema], required: true },
  },
  { timestamps: true }
);

// Compound indexes
quizSchema.index({ chapter: 1, order: 1 });
quizSchema.index({ course: 1, order: 1 });
quizSchema.index({ course: 1, chapter: 1 });

// Analytics and date indexes
quizSchema.index({ "questions.correctAnswer": 1 });
quizSchema.index({ createdAt: -1 });
quizSchema.index({ updatedAt: -1 });

export const QuizModel = model<IQuiz>("quizzes", quizSchema);

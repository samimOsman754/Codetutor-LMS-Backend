import { Schema, model, Types, Document } from "mongoose";

interface QuizProgress {
  completed: boolean;
  score: number;
  completedAt: Date;
}

export interface CourseProgress extends Document {
  user: Types.ObjectId;
  course: Types.ObjectId;
  completedLectures: Map<string, boolean>;
  completedQuizzes: Map<string, QuizProgress>;
  lastViewedLecture?: Types.ObjectId;
  totalLecturesCompleted: number;
  totalQuizzesCompleted: number;
  quizzesCompleted: boolean;
  averageQuizScore: number;
  isCourseCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const quizProgressSchema = new Schema<QuizProgress>(
  {
    completed: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    completedAt: { type: Date },
  },
  { _id: false }
);

const courseProgressSchema = new Schema<CourseProgress>(
  {
    user: { type: Schema.Types.ObjectId, ref: "users", required: true },
    course: { type: Schema.Types.ObjectId, ref: "courses", required: true },
    completedLectures: {
      type: Map,
      of: Boolean,
      default: {},
    },
    completedQuizzes: {
      type: Map,
      of: quizProgressSchema,
      default: {},
    },
    lastViewedLecture: { type: Schema.Types.ObjectId, ref: "lectures" },
    totalLecturesCompleted: { type: Number, default: 0 },
    totalQuizzesCompleted: { type: Number, default: 0 },
    quizzesCompleted: { type: Boolean, default: false },
    averageQuizScore: { type: Number, default: 0 },
    isCourseCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);


courseProgressSchema.index({ user: 1, course: 1 }, { unique: true });

export const CourseProgressModel = model<CourseProgress>(
  "courseProgress",
  courseProgressSchema
);

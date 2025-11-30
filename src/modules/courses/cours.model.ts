import mongoose from "mongoose";
import { Schema } from "mongoose";

export interface ICourse extends Document {
  title: string;
  description: string;
  price: number;
  discount: number;
  stacks: string[];
  thumbnail: {
    public_id: string | null;
    url: string;
  };
  category: string;
  instructor: mongoose.Types.ObjectId;
  level: "beginner" | "intermediate" | "advanced";
  requirements: string[];
  whatYouWillLearn: string[];
  totalDuration: number;
  enrollmentCount: number;
  averageRating: number;
  reviewCount: number;
  status: "draft" | "published" | "archived";
}

const CourseSchema = new Schema<ICourse>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    stacks: {
      type: [String],
      default: [],
    },
    thumbnail: {
      public_id: {
        type: String,
        default: null,
      },
      url: {
        type: String,
        default: "https://placehold.co/600x400",
      },
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },
    requirements: {
      type: [String],
      default: [],
    },
    whatYouWillLearn: {
      type: [String],
      default: [],
    },
    totalDuration: {
      type: Number,
      default: 0, // in seconds
    },
    enrollmentCount: {
      type: Number,
      default: 0,
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

const Course = mongoose.model<ICourse>("Course", CourseSchema);

export default Course;
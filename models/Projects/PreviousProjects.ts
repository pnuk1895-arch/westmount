import { Schema, model, models, type Model } from "mongoose";

// Location Interface
export interface ILocation {
  address: string;
  landmark?: string;
  city?: string;
  state?: string;
  pincode?: string;
  mapUrl?: string;
}

// Complete Project Interface
export interface ICompleteProject {
  title: string;
  slug: string;
  category: string;
  description: string;
  location: ILocation;
  status: string;
  image: string;

  createdAt?: Date;
  updatedAt?: Date;
}

// Location Schema
const locationSchema = new Schema<ILocation>(
  {
    address: {
      type: String,
      required: true,
      trim: true,
    },

    landmark: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    state: {
      type: String,
      trim: true,
    },

    pincode: {
      type: String,
      trim: true,
    },

    mapUrl: {
      type: String,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

// Complete Project Schema
const completeProjectSchema = new Schema<ICompleteProject>(
  {
    title: {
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

    category: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: locationSchema,
      required: true,
    },

    status: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

// Complete Projects Model
const CompleteProjects: Model<ICompleteProject> =
  models.CompleteProjects ||
  model<ICompleteProject>("CompleteProjects", completeProjectSchema);

export default CompleteProjects;

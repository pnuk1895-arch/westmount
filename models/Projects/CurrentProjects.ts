import { Schema, model, models, type Model } from "mongoose";

// Location Interface
export interface ILocation {
  address: string;
  landmark: string;
  city?: string;
  state?: string;
  pincode?: string;
  mapUrl?: string;
}

// Current Project Interface
export interface ICurrentProject {
  category: string;
  slug:string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  locationDetail: ILocation;
  plotSize: string;
  status: string;
  href: string;

  image: {
    src: string;
    alt: string;
  };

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
      required: true,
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

// Current Project Schema
const currentProjectSchema = new Schema<ICurrentProject>(
  {
    category: {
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

    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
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
      type: String,
      required: true,
      trim: true,
    },

    locationDetail: {
      type: locationSchema,
      required: true,
    },

    plotSize: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      required: true,
      trim: true,
    },

    href: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    image: {
      src: {
        type: String,
        required: true,
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  },
);

// Current Project Model
const CurrentProject: Model<ICurrentProject> =
  models.CurrentProject ||
  model<ICurrentProject>("CurrentProject", currentProjectSchema);

export default CurrentProject;

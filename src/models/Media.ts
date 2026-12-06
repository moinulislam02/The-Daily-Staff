import mongoose, { Model, Schema, Types } from "mongoose";

export interface MediaDoc {
  _id: Types.ObjectId;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  alt?: string;
  data: Buffer;
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema = new Schema<MediaDoc>(
  {
    filename: { type: String, required: true, trim: true, maxlength: 160 },
    original_name: { type: String, required: true, trim: true, maxlength: 200 },
    mime_type: { type: String, required: true, trim: true, maxlength: 80 },
    size: { type: Number, required: true, min: 1 },
    alt: { type: String, trim: true, maxlength: 200 },
    data: { type: Buffer, required: true },
  },
  {
    timestamps: true,
  }
);

export const MediaModel: Model<MediaDoc> =
  (mongoose.models.Media as Model<MediaDoc> | undefined) ??
  mongoose.model<MediaDoc>("Media", MediaSchema);

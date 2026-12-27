import mongoose, { Model, Schema, Types } from "mongoose";

export interface ArticleFaqDoc {
  question: string;
  answer: string;
}

export interface ArticleTranslationDoc {
  title: string;
  subtitle?: string;
  summary: string;
  key_points?: string[];
  faqs?: ArticleFaqDoc[];
  body_blocks?: string[];
  body_markdown?: string;
  body_html?: string;
  meta_title?: string;
  meta_description?: string;
}

export interface ArticleSourceDoc {
  publisher: string;
  url: string;
}

export type ArticleStatus = "draft" | "published" | "archived";

export interface ArticleDoc {
  _id: Types.ObjectId;
  external_id: string;
  slug: string;
  category: string;
  subcategory?: string;
  status: ArticleStatus;
  translations: {
    en: ArticleTranslationDoc;
    bn?: ArticleTranslationDoc;
  };
  tags: string[];
  author_name: string;
  author_role: string;
  author_bio?: string;
  reading_time_minutes: number;
  published_at?: Date;
  cover_image: string;
  cover_image_alt: string;
  cover_image_caption?: string;
  cover_image_credit: string;
  social_card_image?: string;
  canonical_url?: string;
  noindex?: boolean;
  previous_slugs?: string[];
  sources: ArticleSourceDoc[];
  division?: string;
  district?: string;
  is_breaking: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const FaqSchema = new Schema<ArticleFaqDoc>(
  {
    question: { type: String, required: true, trim: true, maxlength: 240 },
    answer: { type: String, required: true, trim: true, maxlength: 1200 },
  },
  { _id: false }
);

const TranslationSchema = new Schema<ArticleTranslationDoc>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    subtitle: { type: String, trim: true, maxlength: 240 },
    summary: { type: String, required: true, trim: true, maxlength: 400 },
    key_points: { type: [String], default: [] },
    faqs: { type: [FaqSchema], default: [] },
    body_blocks: { type: [String], default: undefined },
    body_markdown: { type: String },
    body_html: { type: String },
    meta_title: { type: String, trim: true, maxlength: 70 },
    meta_description: { type: String, trim: true, maxlength: 160 },
  },
  { _id: false }
);

const SourceSchema = new Schema<ArticleSourceDoc>(
  {
    publisher: { type: String, required: true, trim: true, maxlength: 120 },
    url: { type: String, required: true, trim: true, maxlength: 500 },
  },
  { _id: false }
);

const ArticleSchema = new Schema<ArticleDoc>(
  {
    external_id: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      maxlength: 160,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
      trim: true,
      maxlength: 160,
    },
    category: {
      type: String,
      required: true,
      index: true,
      lowercase: true,
      trim: true,
    },
    subcategory: {
      type: String,
      index: true,
      lowercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      index: true,
    },
    translations: {
      en: { type: TranslationSchema, required: true },
      bn: { type: TranslationSchema, required: false },
    },
    tags: { type: [String], default: [] },
    author_name: { type: String, required: true, trim: true, maxlength: 80 },
    author_role: {
      type: String,
      default: "Staff Correspondent",
      trim: true,
      maxlength: 80,
    },
    author_bio: { type: String, trim: true, maxlength: 400 },
    reading_time_minutes: { type: Number, default: 4, min: 1, max: 60 },
    published_at: { type: Date, index: true },
    cover_image: { type: String, required: true, trim: true },
    cover_image_alt: { type: String, required: true, trim: true, maxlength: 200 },
    cover_image_caption: { type: String, trim: true, maxlength: 260 },
    cover_image_credit: {
      type: String,
      default: "The Daily Staff",
      trim: true,
      maxlength: 100,
    },
    social_card_image: { type: String, trim: true },
    canonical_url: { type: String, trim: true, maxlength: 500 },
    noindex: { type: Boolean, default: false },
    previous_slugs: { type: [String], default: [], index: true },
    sources: { type: [SourceSchema], default: [] },
    division: { type: String, trim: true },
    district: { type: String, trim: true },
    is_breaking: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

ArticleSchema.index({ status: 1, published_at: -1 });
ArticleSchema.index({ category: 1, subcategory: 1, status: 1, published_at: -1 });

export const ArticleModel: Model<ArticleDoc> =
  (mongoose.models.Article as Model<ArticleDoc> | undefined) ??
  mongoose.model<ArticleDoc>("Article", ArticleSchema);

import { Schema, model, Types } from "mongoose";

const productSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        model: {
            type: String,
            required: true,
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },

        shortDescription: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        categoryId: {
            type: [Schema.Types.ObjectId],
            ref: "Category",
            required: true,
        },

        thumbnail: {
            type: String,
            required: true,
        },

        gallery: [
            {
                type: String,
            },
        ],

        tags: [
            {
                type: String,
                lowercase: true,
            },
        ],

        specifications: {
            type: Map,
            of: String,
        },

        variantOptions: {
            color: [String],
            storage: [String],
            size: [String],
            material: [String],
        },

        isPublished: {
            type: Boolean,
            default: true,
        },

        isFeatured: {
            type: Boolean,
            default: false,
        },

        seo: {
            title: String,
            description: String,
            keywords: [String],
        },
    },
    {
        timestamps: true,
    },
);

//  todo : indexing
const Product = model("Product", productSchema);
export default Product;

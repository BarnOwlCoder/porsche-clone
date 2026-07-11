import { Schema, model, Types } from "mongoose";

const productVariantSchema = new Schema(
  {
    productId: {
      type: Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },

    sku: {
      type: String,
      required: true,
      unique: true,
    },

    barcode: {
      type: String,
    },

    attributes: {
      color: String,
      storage: String,
      size: String,
      material: String,
    },

    price: {
      type: Number,
      required: true,
    },

    salePrice: {
      type: Number,
      default: null,
    },

    costPrice: {
      type: Number,
    },

    currency: {
      type: String,
      default: "USD",
    },

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },

    lowStockAlert: {
      type: Number,
      default: 5,
    },

    weight: Number,

    dimensions: {
      length: Number,
      width: Number,
      height: Number,
    },

    images: [
      {
        type: String,
      },
    ],

    thumbnail: String,

    isDefault: {
      type: Boolean,
      default: false,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const ProductVariant = model("ProductVariant", productVariantSchema);
export default ProductVariant
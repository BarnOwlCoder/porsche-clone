import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import ApiService from "../../Service/apiService.mjs";
import Product from "./productMd.mjs";
import ProductVariant from "../Product-Variant/productVariantMd.mjs";
// Import your Order model here to check for existing orders
import Order from "../Order/orderMd.mjs";
import AppError from "../../Utils/AppError.mjs";
import { __dirname } from "../../../app";

const IMAGE_DIR = path.join(__dirname, "Public", "Images");

export const getProductsByModel = async (query) => {
    // Removed the undefined { model } argument from find()
    const feature = new ApiService(Product, query)
        .find()
        .sort()
        .pagination()
        .select()
        .populate([{ path: "categoryId", select: "title" }])
        .lean();

    return await feature.execute();
};

export const getOneProduct = async (id) => {
    // getOne should query by ID (or slug) and return a single document
    const product = await Product.findById(id)
        .populate([{ path: "categoryId", select: "title" }])
        .lean();

    return product;
};

export const createProduct = async (fields) => {
    return await Product.create(fields);
};

export const updateProduct = async (id, fields) => {
    const product = await Product.findById(id);

    // Null check: Ensure product exists before iterating its properties
    if (!product) return null;

    // update gallery
    if (fields.gallery && product.gallery) {
        for (let img of product.gallery) {
            // FIXED: Replaced 'req.body.gallery' with 'fields.gallery'
            let match = fields.gallery.find((item) => item === img);
            if (!match) {
                const imgPath = path.join(IMAGE_DIR, img);
                if (fs.existsSync(imgPath)) {
                    fs.unlinkSync(imgPath);
                }
            }
        }
    }

    const newPr = await Product.findByIdAndUpdate(id, fields, {
        new: true,
        runValidators: true,
    });

    return newPr;
};

export const removeProduct = async (id) => {
    const product = await Product.findById(id);

    // Null check
    if (!product) return null;

    // TODO COMPLETED: Check if product exists in any orders
    // Adjust the query based on how your Order schema stores product IDs
    const isOrdered = await Order.exists({ "products.productId": id });
    if (isOrdered) {
        // You can throw an AppError here which the controller's catch block will handle
        throw AppError.badRequest("Cannot remove product. It is linked to existing orders.");
    }

    // remove gallery safely
    if (product.gallery) {
        for (let img of product.gallery) {
            const imgPath = path.join(IMAGE_DIR, img);
            if (fs.existsSync(imgPath)) {
                fs.unlinkSync(imgPath);
            }
        }
    }

    await Product.findByIdAndDelete(id);
    await ProductVariant.deleteMany({ productId: id });

    return true;
};

import fs from "fs";

import ApiService from "../../Service/apiService.mjs";
import Product from "./productMd.mjs";
import ProductVariant from "../Product-Variant/productVariantMd.mjs";

export const getProductsByModel = async (query) => {
    const feature = new ApiService(Product, query)
        .find({ model })
        .sort()
        .pagination()
        .select()
        .populate([{ path: "categoryId", select: "title" }])
        .lean();
    const result = await feature.execute();

    return result;
};

export const getOneProduct = async (query) => {
    const feature = new ApiService(Product, query)
        .find({ model })
        .sort()
        .pagination()
        .select()
        .populate([{ path: "categoryId", select: "title" }])
        .lean();
    const result = await feature.execute();

    return result;
};

export const createProduct = async (fields) => {
    const product = await Product.create(fields);
    return product;
};

export const updateProduct = async (id, fields) => {
    const product = await Product.findById(id);

    // update gallery
    if (fields.gallery) {
        for (let img of product.gallery) {
            let match = req.body.gallery.find((item) => item == img);
            if (!match) {
                if (fs.existsSync(`${__dirname}/Public/Images/${img}`)) {
                    fs.unlinkSync(`${__dirname}/Public/Images/${img}`);
                }
            }
        }
    }

    const newPr = await Product.findByIdAndUpdate(id, fields, { new: true, runValidators: true });

    return newPr;
};

export const removeProduct = async (id) => {
    const product = await Product.findById(id);

    // todo - if user ordered the product don't allow to remove it

    // remove gallery
    for (let img of product.gallery) {
        if (fs.existsSync(`${__dirname}/Public/Images/${img}`)) {
            fs.unlinkSync(`${__dirname}/Public/Images/${img}`);
        }
    }

    await Product.findByIdAndDelete(id);
    await ProductVariant.deleteMany({ productId: id });

    return true;
};

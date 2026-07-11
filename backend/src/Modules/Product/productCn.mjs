import ApiResponse from "../../Utils/ApiResponse.mjs";
import AppError from "../../Utils/AppError.mjs";
import { createProduct, getOneProduct, getProductsByModel, removeProduct, updateProduct } from "./productSer.mjs";

export const getAll = async (req, res, next) => {
    try {
        const data = await getProductsByModel(req.query);
        if (data.data.length == 0) throw AppError.notFound("Products not found");

        return res.status(200).json(new ApiResponse.ok(data));
    } catch (err) {
        next(err);
    }
};

export const getOne = async (req, res, next) => {
    try {
        const data = await getOneProduct(req.query);
        if (data.data.length == 0) throw AppError.notFound("Products not found");

        return res.status(200).json(new ApiResponse.ok(data));
    } catch (err) {
        next(err);
    }
};

export const create = async (req, res, next) => {
    try {
        const data = await createProduct(req.body);
        // ? how to get sever or database error ?

        return res.status(201).json(new ApiResponse.created(data, "Product created successfully"));
    } catch (err) {}
};

export const update = async (req, res, next) => {
    try {
        const { slug, categoryId, seo, isPublished, ...otherFields } = req.body;
        const data = await updateProduct(req.params.id, otherFields);

        return res.status(200).json(new ApiResponse.ok(data));
    } catch (err) {
        next(err);
    }
};

export const remove = async (req, res, next) => {
    try {
        const data = await removeProduct(req.params.id);

        return res.status(204).json(new ApiResponse.remove("Product removed successfully."));
    } catch (err) {
        next(err);
    }
};

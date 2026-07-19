import ApiResponse from "../../Utils/ApiResponse.mjs";
import AppError from "../../Utils/AppError.mjs";
import { 
    createProduct, 
    getOneProduct, 
    getProductsByModel, 
    removeProduct, 
    updateProduct 
} from "./productSer.mjs";

export const getAll = async (req, res, next) => {
    try {
        const data = await getProductsByModel(req.query);
        // Ensure data exists and the array isn't empty
        if (!data || !data.data || data.data.length === 0) {
            throw AppError.notFound("Products not found");
        }

        return res.status(200).json(new ApiResponse.ok(data));
    } catch (err) {
        next(err);
    }
};

export const getOne = async (req, res, next) => {
    try {
        // Typically, getting a single item relies on req.params.id rather than req.query
        const data = await getOneProduct(req.params.id); 
        
        // Single records usually return an object, not an array. Check if it's null/undefined.
        if (!data) {
            throw AppError.notFound("Product not found");
        }

        return res.status(200).json(new ApiResponse.ok(data));
    } catch (err) {
        next(err);
    }
};

export const create = async (req, res, next) => {
    try {
        const data = await createProduct(req.body);
        
        // Database errors (like validation or duplicate constraints) thrown by your DB driver 
        // will automatically bypass the lines below and get caught by the catch block.
        return res.status(201).json(new ApiResponse.created(data, "Product created successfully"));
    } catch (err) {
        // next(err) passes the DB/Server error to your Express global error handler
        next(err);
    }
};

export const update = async (req, res, next) => {
    try {
        // Good practice: preventing mass assignment by excluding sensitive/restricted fields
        const { slug, categoryId, seo, isPublished, ...otherFields } = req.body;
        const data = await updateProduct(req.params.id, otherFields);

        // Missing check: What if the product to update doesn't exist?
        if (!data) {
            throw AppError.notFound("Product not found to update");
        }

        return res.status(200).json(new ApiResponse.ok(data, "Product updated successfully"));
    } catch (err) {
        next(err);
    }
};

export const remove = async (req, res, next) => {
    try {
        const data = await removeProduct(req.params.id);

        // Missing check: What if the product to delete doesn't exist?
        if (!data) {
            throw AppError.notFound("Product not found to delete");
        }

        // Note: HTTP 200 is better here because 204 (No Content) shouldn't have a JSON body.
        // If you MUST use 204, use res.status(204).end(); instead.
        return res.status(200).json(new ApiResponse.remove("Product removed successfully."));
    } catch (err) {
        next(err);
    }
};
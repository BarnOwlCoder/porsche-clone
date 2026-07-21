import path from "path";
import fs from "fs/promises"; // <-- Use the promise-based fs API
import ApiService from "../../Service/apiService.mjs";
import ApiResponse from "../../Utils/ApiResponse.mjs";
import AppError from "../../Utils/AppError.mjs";
import Car from "./carMd.mjs";
import { __dirname } from "../../../app";

export const getAll = async (req, res, next) => {
    try {
        const features = new ApiService(Car, req.query).find().sort().select().pagination().populate("variantId").lean();
        const result = await features.execute();

        // Removed the 404 throw: returning an empty array is best practice
        return res.status(200).json(ApiResponse.called(result));
    } catch (err) {
        next(err);
    }
};

export const getOne = async (req, res, next) => {
    try {
        // Ensure ApiService is correctly grabbing req.params.id if it's meant to find by ID
        const model = new ApiService(Car, req.query).findById(req.params.id).sort().select().pagination().populate("variantId").lean();
        const result = await model.execute();

        // Fixed the length check
        if (!result || !result.data) throw AppError.notFound("Model not found.");

        return res.status(200).json(ApiResponse.called(result));
    } catch (err) {
        next(err);
    }
};

export const create = async (req, res, next) => {
    try {
        const model = await Car.create(req.body);
        return res.status(201).json(ApiResponse.created(model, "Model created successfully."));
    } catch (err) {
        next(err);
    }
};

export const update = async (req, res, next) => {
    try {
        const { slug, isActive, order, gallery, ...otherFields } = req.body;
        const updateData = { ...otherFields };

        // ? Use $addToSet to add unique images in the same DB call (assuming Mongoose)
        if (gallery && gallery.length > 0) {
            updateData.$addToSet = { gallery: { $each: gallery } };
        }

        const model = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
        if (!model) throw AppError.notFound("Model not found!");

        return res.status(200).json(ApiResponse.called({}, "Model Updated Successfully."));
    } catch (err) {
        next(err);
    }
};

export const remove = async (req, res, next) => {
    try {
        const model = await Car.findById(req.params.id);

        if (!model) throw AppError.notFound("Model not found!");
        if (model.order > 0) throw AppError.forbidden("You can't delete this model because someone ordered it.");

        // ? Non-blocking asynchronous file deletion
        if (model.gallery && model.gallery.length > 0) {
            const deletePromises = model.gallery.map(async (img) => {
                const filePath = path.join(__dirname, "Public", "Images", img);
                try {
                    await fs.access(filePath); // Checks if file exists
                    await fs.unlink(filePath); // Deletes file
                } catch (error) {
                    console.error(`Failed to delete image ${img}:`, error.message);
                }
            });
            await Promise.all(deletePromises);
        }

        await Car.findByIdAndDelete(req.params.id);

        return res.status(200).json(ApiResponse.remove("Model deleted successfully"));
    } catch (err) {
        next(err);
    }
};

// export const getAllByModel = async (req, res, next) => {
//     try {
//         // 1. Grab the parent model's ID from the URL parameters
//         const { modelId } = req.params;

//         // 2. Safely inject that ID into the query filter
//         // This ensures we only fetch items related to this specific model
//         req.query.filter = {
//             ...req.query.filter,
//             model: modelId, // Make sure 'model' matches the exact field name in your schema
//         };

//         // 3. Pass the target Mongoose model and the updated query to ApiService
//         // (Replace 'TargetModel' below with whatever model you are actually querying, e.g., Car, Part, etc.)
//         const features = new ApiService(TargetModel, req.query)
//             .find()
//             .sort()
//             .select()
//             .pagination()
//             .populate() // Add specific fields here if needed, like .populate('model')
//             .lean();

//         const result = await features.execute();

//         return res.status(200).json(ApiResponse.called(result));
//     } catch (err) {
//         next(err);
//     }
// };

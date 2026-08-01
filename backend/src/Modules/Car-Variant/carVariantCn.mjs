import { promises as fs } from "fs";

import ApiService from "../../Service/apiService.mjs";
import ApiResponse from "../../Utils/ApiResponse.mjs";
import AppError from "../../Utils/AppError.mjs";
import Car from "../Car/carMd.mjs";
import CarVariant from "./carVariantMd.mjs";
import path from "path";
import { __dirname } from "../../../app";

// get all car variant
export const getAll = async (req, res, next) => {
    try {
        const features = new ApiService(CarVariant, req.query)
            .find()
            .sort()
            .select()
            .pagination()
            .populate("model")
            .lean();
        const result = await features.execute();

        if (result.data.length == 0) throw AppError.notFound("Variants not found");
        return res.status(200).json(ApiResponse.called(result));
    } catch (err) {
        next(err);
    }
};

// get one car variant
export const getOne = async (req, res, next) => {
    try {
        const modelVariant = await CarVariant.findById(req.params.id).populate("model");
        if (!modelVariant) throw AppError.notFound("Variant not found");

        return res.status(200).json(ApiResponse.called(modelVariant));
    } catch (err) {
        next(err);
    }
};

// create car variant
export const create = async (req, res, next) => {
    try {
        const modelId = req.query.modelId;

        // 1. Create the database record
        const variant = await CarVariant.create({ ...req.body, model: modelId });
        const car = await Car.findByIdAndUpdate(
            variant.model,
            { $addToSet: { variantId: variant._id } },
            { new: true, runValidators: true },
        );
        return res.status(201).json(ApiResponse.created(variant, "Variant created successfully."));
    } catch (err) {
        next(err);
    }
};

// update car variant
export const update = async (req, res, next) => {
    try {
        const { order, model, ...otherFields } = req.body;
        const { id } = req.params;
        const { slug } = req.query;

        const updateData = { ...otherFields };

        const carVariant = await CarVariant.findById(id);
        if (!carVariant) throw AppError.notFound("Variant not found.");

        const variant = await CarVariant.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

        if (updateData.images && Array.isArray(updateData.images) && updateData.images.length > 0) {
            const safeSlug = path.basename(slug || "default-name");
            const assetsPath = path.join(__dirname, "Public", "Assets", safeSlug);

            await fs.mkdir(assetsPath, { recursive: true });

            const dirPath = path.join(assetsPath, "variant");
            const updatePromises = updateData.images.map(async (img) => {
                const safeImg = path.basename(img);
                const filePath = path.join(dirPath, safeImg);

                try {
                    await fs.unlink(filePath);
                } catch (err) {
                    if (err.code !== "ENOENT") {
                        throw AppError.badRequest(`Failed to remove image: ${safeImg}`, err);
                    }
                }
            });

            // FIXED: Await the array of promises
            await Promise.all(updatePromises);
        }

        return res.status(200).json(ApiResponse.called(variant, "Variant updated successfully."));
    } catch (err) {
        next(err);
    }
};

// remove car variant
export const remove = async (req, res, next) => {
    const { slug } = req.query;
    try {
        const carVariant = await CarVariant.findById(req.params.id);
        if (!carVariant) throw AppError.notFound("Variant not found.");

        const safeSlug = path.basename(slug || "default-name");
        const dirPath = path.join(__dirname, "Public", "assets", safeSlug, "variant");

        const removePromises = carVariant.images.map(async (img) => {
            const safeImg = path.basename(img);
            const filePath = path.join(dirPath, safeImg);

            try {
                await fs.access(filePath);
                await fs.unlink(filePath);
            } catch (err) {
                if (err.code !== "ENOENT") {
                    throw AppError.badRequest(`Failed to remove image: ${safeImg}`, err);
                }
            }
        });
        await Promise.all(removePromises);
        await Car.findByIdAndUpdate(carVariant.model, {
            $pull: {
                variantId: carVariant._id,
            },
        });
        await CarVariant.findByIdAndDelete(req.params.id);
        return res.status(200).json(ApiResponse.remove("Variant removed successfully."));
    } catch (err) {
        next(err);
    }
};

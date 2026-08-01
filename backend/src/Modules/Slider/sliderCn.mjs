// import fs from "fs/promises"
import fs from "fs/promises";
import path from "path";

import ApiService from "../../Service/apiService.mjs";
import ApiResponse from "../../Utils/ApiResponse.mjs";
import AppError from "../../Utils/AppError.mjs";
import Slider from "./sliderMd.mjs";
import { __dirname } from "../../../app.js";

const storage = path.join(__dirname, "Public", "assets", "slider");

// get all slider
export const getAll = async (req, res, next) => {
    try {
        const sliders = new ApiService(Slider, req.query).find().sort().select().pagination().populate("modelId");
        const result = await sliders.execute();
        if (result.data.length <= 0) throw AppError.notFound("Sliders not found.");

        return res.status(200).json(ApiResponse.called(result));
    } catch (err) {
        next(err);
    }
};

// get one slider
export const getOne = async (req, res, next) => {
    try {
        const { id } = req.params;
        const slider = await Slider.findById(id).populate("modelId");

        if (!slider) throw AppError.notFound("Slider not found.");

        return res.status(200).json(ApiResponse.called(slider));
    } catch (err) {
        next(err);
    }
};

// create slider
export const create = async (req, res, next) => {
    try {
        const slider = await Slider.create(req.body);
        return res.status(201).json(ApiResponse.created(slider));
    } catch (err) {
        next(err);
    }
};

// update slider
export const update = async (req, res, next) => {
    try {
        // 1. Fallback to empty arrays to prevent TypeError if not provided in req.body
        const imagesUrl = req.body.imagesUrl || [];
        const videosUrl = req.body.videosUrl || [];
        const { id } = req.params;

        const slider = await Slider.findById(id);
        if (!slider) throw AppError.notFound("Slider not found");

        const newSlider = await Slider.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

        const dirSlider = path.join(slider.pageName, slider.positionName);
        const unlinkPromises = []; // Store promises for parallel deletion

        // * update image file system path
        for (let img of (slider.imagesUrl || [])) {
            if (!imagesUrl.includes(img)) {
                const filePath = path.join(storage, dirSlider, "images", img);
                // Gracefully ignore ENOENT on individual file deletion
                unlinkPromises.push(fs.unlink(filePath).catch(e => e.code === 'ENOENT' ? null : Promise.reject(e)));
            }
        }

        // * update video file system path
        for (let video of (slider.videosUrl || [])) {
            const exist = videosUrl.find((v) => v.url == video.url);
            if (!exist) {
                const videoPath = path.join(storage, dirSlider, "videos", video.url);
                unlinkPromises.push(fs.unlink(videoPath).catch(e => e.code === 'ENOENT' ? null : Promise.reject(e)));
                
                const thumbnailExist = videosUrl.find((v) => v.thumbnailUrl == video.thumbnailUrl);
                if (!thumbnailExist && video.thumbnailUrl) {
                    const thumbnailPath = path.join(storage, slider.pageName, slider.positionName, "videos", video.thumbnailUrl);
                    unlinkPromises.push(fs.unlink(thumbnailPath).catch(e => e.code === 'ENOENT' ? null : Promise.reject(e)));
                }
            }
        }

        // Run all deletions concurrently
        await Promise.all(unlinkPromises);

        return res.status(200).json(ApiResponse.called(newSlider, "Slider updated successfully."));
    } catch (err) {
        // 2. Just pass the error to the global handler. No raw throws.
        next(err);
    }
};

// export const update = async (req, res, next) => {
//     try {
//         const { imagesUrl, videosUrl } = req.body;
//         const { id } = req.params;

//         const slider = await Slider.findById(id);
//         if (!slider) throw AppError.notFound("Slider not found");

//         const newSlider = await Slider.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

//         const dirSlider = path.join(slider.pageName, slider.positionName);

//         // * update image file system path
//         for (let img of slider.imagesUrl) {
//             if (!imagesUrl.includes(img)) {
//                 const filePath = path.join(storage, dirSlider, "images", img);

//                 await fs.unlink(filePath);
//             }
//         }

//         // * update video file system path
//         for (let video of slider.videosUrl) {
//             const exist = videosUrl.find((v) => v.url == video.url);
//             if (!exist) {
//                 const videoPath = path.join(storage, dirSlider, "videos", video.url);
//                 const thumbnailPath = path.join(
//                     storage,
//                     slider.pageName,
//                     slider.positionName,
//                     "videos",
//                     video.thumbnailUrl,
//                 );

//                 await fs.unlink(videoPath);
//                 const thumbnailExist = videosUrl.find((v) => v.thumbnailUrl == video.thumbnailUrl);
//                 if (!thumbnailExist) {
//                     await fs.unlink(thumbnailPath);
//                 }
//             }
//         }

//         return res.status(200).json(ApiResponse.called(newSlider, "Slider updated successfully."));
//     } catch (err) {
//         if (err.code !== "ENOENT") throw err;
//         next(err);
//     }
// };

// remove slider
export const remove = async (req, res, next) => {
    try {
        const { id } = req.params;
        const slider = await Slider.findById(id);

        if (!slider) throw AppError.notFound("Slider not found");
        
        // 3. Security Check: Prevent root folder wipe if properties are missing
        if (slider.pageName && slider.positionName) {
            const dirSlider = path.join(slider.pageName, slider.positionName);
            const imagesPath = path.join(storage, dirSlider, "images");
            const videosPath = path.join(storage, dirSlider, "videos");

            // Execute folder removal concurrently and ignore missing folders (ENOENT)
            await Promise.all([
                fs.rm(imagesPath, { recursive: true, force: true }).catch(e => e.code === 'ENOENT' ? null : Promise.reject(e)),
                fs.rm(videosPath, { recursive: true, force: true }).catch(e => e.code === 'ENOENT' ? null : Promise.reject(e))
            ]);
        }

        // Delete from DB only after we've handled the files
        await Slider.findByIdAndDelete(id);

        return res.status(200).json(ApiResponse.remove("Slider removed successfully."));
    } catch (err) {
        next(err);
    }
};
// export const remove = async (req, res, next) => {
//     try {
//         const { id } = req.params;

//         const slider = await Slider.findById(id);

//         if (!slider) throw AppError.notFound("Slider not found");
        
//         await Slider.findByIdAndDelete(id);
        
//         const dirSlider = path.join(slider.pageName, slider.positionName);
//         const imagesPath = path.join(storage, dirSlider, "images");

//         await fs.rm(imagesPath, {
//             recursive: true,
//             force: true,
//         });

//         const videosPath = path.join(storage, dirSlider, "videos");

//         await fs.rm(videosPath, {
//             recursive: true,
//             force: true,
//         });

//         return res.status(200).json(ApiResponse.remove("Slider removed successfully."));
//     } catch (err) {
//         if (err.code !== "ENOENT") throw err;
//         next(err);
//     }
// };

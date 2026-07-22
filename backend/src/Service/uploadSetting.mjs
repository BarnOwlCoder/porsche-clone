import multer from "multer";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { __dirname } from "../../app";

// 2. Your Validation Rules
const allowedMimeTypes = new Map([
    ["image/jpeg", ".jpg"],
    ["image/png", ".png"],
    ["image/webp", ".webp"],
    ["image/gif", ".gif"],
    ["image/svg+xml", ".svg"],
    ["video/mp4", ".mp4"],
    ["video/webm", ".webm"],
    ["application/pdf", ".pdf"],
]);

const maxFileSize = 25 * 1024 * 1024; // 25 MB

const fileFilter = (req, file, cb) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
        return cb(
            new Error("Invalid file type. Allowed types: jpg, png, webp, gif, svg, mp4, webm, pdf"),
            false, // Tell Multer to reject this file
        );
    }
    cb(null, true);
};

// 3. Our Dynamic Disk Storage
const createStorage = (isVariant = false) => {
    return multer.diskStorage({
        destination: async (req, file, cb) => {
            try {
                const rawSlug = isVariant ? req.body.modelSlug : req.body.slug;
                const safeSlug = path.basename(rawSlug || "default-slug");

                let dirPath = path.join(__dirname, "Public", "Assets", safeSlug);

                if (isVariant) {
                    dirPath = path.join(dirPath, "variant");
                }

                await fs.mkdir(dirPath, { recursive: true });
                cb(null, dirPath);
            } catch (error) {
                cb(error, null);
            }
        },
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

            // SECURITY BONUS: Force the extension based on the validated mimetype Map
            // instead of trusting the extension the user sent.
            const safeExtension = allowedMimeTypes.get(file.mimetype);
            cb(null, uniqueSuffix + safeExtension);
        },
    });
};

// 4. Combine everything into a middleware factory
const createUploadMiddleware = (isVariant) => {
    return multer({
        storage: createStorage(isVariant),
        fileFilter,
        limits: {
            fileSize: maxFileSize,
            files: 10,
        },
    });
};

// 5. Export for your routes
export { allowedMimeTypes, maxFileSize };
export const uploadCarImages = createUploadMiddleware(false);
export const uploadVariantImages = createUploadMiddleware(true);

import { createUploader } from "../../Utils/uploadSetting.mjs";

// --- Uploader 1: Standard Cars ---

// Returns something like: "mustang-gt"
const carUploader = createUploader((req) => {
    const slug = req.body.slug || "default-car";
    return slug; 
});

// --- Uploader 2: Car Variants ---
// Returns something like: "mustang-gt/variant/v8"
const variantUploader = createUploader((req) => {
    const mainSlug = req.body.slug || "default-car";
    const variantSlug = req.body.variantSlug || "default-variant";
    return `${mainSlug}/variant/${variantSlug}`; 
});


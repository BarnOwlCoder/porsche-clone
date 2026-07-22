import mongoose from "mongoose";

const carModelSchema = new mongoose.Schema(
    {
        model: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        variantId: {
            type: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "CarVariant",
                },
            ],
            default: [],
        },

        description: {
            type: String,
            default: "",
        },

        thumbnail: {
            type: String,
            default: "",
        },

        gallery: [
            {
                type: String,
            },
        ],

        isActive: {
            type: Boolean,
            default: true,
        },

        order: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    },
);

carSchema.pre("save", function (next) {
    if (this.isModified("model")) {
        this.slug = this.model
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]/g, "-");
    }
    next();
});

const Car = mongoose.model("CarModel", carModelSchema);
export default Car;

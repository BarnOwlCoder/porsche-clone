import mongoose from "mongoose";

const carVariantSchema = new mongoose.Schema(
    {
        model: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CarModel",
            required: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },

        year: {
            type: Number,
            required: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        currency: {
            type: String,
            default: "USD",
        },

        engine: {
            type: String,
        },

        horsepower: {
            type: Number,
        },

        transmission: {
            type: String,
            enum: ["Manual", "Automatic", "PDK"],
        },

        drivetrain: {
            type: String,
            enum: ["RWD", "AWD"],
        },

        acceleration: {
            type: Number, // 0-100 km/h
        },

        topSpeed: {
            type: Number,
        },

        images: [
            {
                type: String,
            },
        ],

        stock: {
            type: Number,
            default: 0,
            min: 0,
        },

        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    },
);

carVariantSchema.index({ model: 1, slug: 1 }, { unique: true });

carVariantSchema.pre("save", function (next) {
    if (this.isModified("name")) {
        this.slug = this.name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]/g, "-");
    }
    next();
});
const CarVariant = mongoose.model("CarVariant", carVariantSchema);

export default CarVariant;

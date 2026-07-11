import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        // Authentication
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            select: false,
        },

        // Personal Information
        firstName: {
            type: String,
            required: true,
            trim: true,
        },

        lastName: {
            type: String,
            required: true,
            trim: true,
        },

        phone: {
            type: String,
            trim: true,
        },

        avatar: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Media",
        },

        birthday: Date,

        salutation: {
            type: String,
            enum: ["mr", "mrs", "ms", "miss"],
        },

        // Account
        role: {
            type: String,
            enum: ["user", "admin", "seller"],
            default: "user",
        },

        status: {
            type: String,
            enum: ["active", "inactive", "blocked"],
            default: "active",
        },

        emailVerified: {
            type: Boolean,
            default: false,
        },

        phoneVerified: {
            type: Boolean,
            default: false,
        },

        // Relations
        wishlist: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
            },
        ],

        defaultAddress: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Address",
        },

        // Preferences
        language: {
            type: String,
            default: "en",
        },

        currency: {
            type: String,
            default: "USD",
        },

        theme: {
            type: String,
            enum: ["light", "dark"],
            default: "light",
        },

        // Metadata
        lastLogin: Date,
    },
    {
        timestamps: true,
    },
);

// indexing
userSchema.index({ email: true });

const User = mongoose.model("User", userSchema);
export default User;

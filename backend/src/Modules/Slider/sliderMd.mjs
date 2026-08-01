import { Schema, model } from "mongoose";

const sliderSchema = new Schema(
    {
        pageName: {
            type: String,
            required: [true, "Page name is required."],
            trim: true,
            default: "Home",
        },

        positionName: {
            type: String,
            required: [true, "Position name is required."],
            default: "Banner",
        },

        modelId: {
            type: Schema.Types.ObjectId,
            ref: "Car",
        },
        title: {
            type: String,
            required: [true, "A slider must have a title or heading"],
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        // 1. The Main Image (Used if there is no video)
        imagesUrl: {
            type: [String],
            required: [
                function () {
                    return !this.videoUrl;
                },
                "An image URL is required if no video is provided",
            ],
            default: [],
        },

        // 2. The Video (For the hover effect)
        videosUrl: {
            type: [
                {
                    thumbnailUrl: {
                        type: String,
                        required: [
                            function () {
                                return !!this.videoUrl;
                            },
                            "A thumbnail URL is required if a video is provided",
                        ],
                    },

                    url: {
                        type: String,
                        required: true,
                    },
                },
            ],
            default: [],
        },

        // 3. The Thumbnail (The "poster" before the video plays)

        callToActionText: {
            type: String,
            default: "Learn More",
        },
        callToActionLink: {
            type: String,
            match: [
                /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)/,
                "Please fill a valid URL",
            ],
            default: "/",
        },

        order: {
            type: Number,
        },
    },
    {
        timestamps: true,
    },
);

// todo - add a pre save for convert pagename to slug

const Slider = model("Slider", sliderSchema);

export default Slider;

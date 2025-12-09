import mongoose from "mongoose";

const contentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    link: {
        type: String
    },
    content: {
        type: String,
        enum: ["Article", "Video", "Audio"],
        required: true
    },
    tags: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tag"
        }
    ],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    live: {
        type: Boolean,
        default: false
    }
})

export default mongoose.model("Content", contentSchema);
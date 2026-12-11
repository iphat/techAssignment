import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    source: {
        type: String,
        required: true,
        enum: [
            "Website",
            "LinkedIn",
            "Referral",
            "Advertisement",
            "Other"
        ]
    },
    status: {
        type: String,
        enum: [
            "New",
            "Contacted",
            "Qualified",
            "Lost"
        ],
        default: "New"
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "user id is required for creating post"]
    },
}, { timestamps: true });

const leadModel = mongoose.model("Lead", leadSchema);

export default leadModel;
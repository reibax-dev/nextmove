import { Schema, model } from "mongoose";

const tokenSchema = new Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

tokenSchema.index({ createdAt: 1 }, { expireAfterSeconds: 600 });

export const TokenModel = model("Token", tokenSchema);
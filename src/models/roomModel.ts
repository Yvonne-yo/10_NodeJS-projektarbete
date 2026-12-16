import mongoose, { type InferSchemaType } from 'mongoose';

// Schema matching the project specification for Rooms
const roomSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        capacity: { type: Number, required: true, min: 1 },
        type: { type: String, enum: ['workspace', 'conference'], required: true },
    },
    { timestamps: true }
);

// Automatically infer (extract/derive) the TypeScript type directly from the Mongoose schema
export type RoomType = InferSchemaType<typeof roomSchema>;

export const Room = mongoose.model('Room', roomSchema);
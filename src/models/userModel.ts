import mongoose, { type InferSchemaType } from 'mongoose';

// Schema matching the project specification for Users
const userSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true, trim: true },
        password: { type: String, required: true }, 
        role: { type: String, enum: ['User', 'Admin'], default: 'User'},
    },
    { timestamps: true}     // createdAt and updatedAt is automatically added
);

// Automatically infer (extract/derive) the TypeScript type directly from the Mongoose schema
export type UserType = InferSchemaType<typeof userSchema>;

export const User = mongoose.model('User', userSchema);

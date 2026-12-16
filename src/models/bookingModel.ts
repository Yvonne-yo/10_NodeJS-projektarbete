import mongoose, { type InferSchemaType } from 'mongoose';

// Schema matching the project specification for Bookings
const bookingSchema = new mongoose.Schema(
    {
        roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        startTime: { type: Date, required: true },
        endTime: { type: Date, required: true },
    },
    { timestamps: true }
);

// Combined index to optimize queries when checking for overlapping bookings on a specific room
// 1 = ascending order and -1 = descending order
bookingSchema.index({ roomId: 1, startTime: 1, endTime: 1 });   

// Automatically infer (extract/derive) the TypeScript type directly from the Mongoose schema
export type BookingType = InferSchemaType<typeof bookingSchema>;

export const Booking = mongoose.model('Booking', bookingSchema);
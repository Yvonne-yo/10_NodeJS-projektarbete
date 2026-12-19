// Defines all valid coworking space room types in the application
export type RoomCategory = 'conference' | 'workspace';

// Array of valid room types for runtime validation and Mongoose schema enum
// RoomCategory[] means an array containing only valid RoomCategory strings
export const ROOM_TYPES: RoomCategory[] = ['conference' , 'workspace'];


//----- Socket.IO Event Contracts -----
// Why this file exists:
// Without TypeScript interfaces, typos in event names (e.g. 'bookingCreatd') fail silently at runtime.
// By defining event contracts here, TypeScript gives autocomplete and catches mismatches at compile time.

// 'interface' defines the exact shape (property names and data types) that an object must have
export interface BookingNotificationPayload {
    bookingId: string;
    roomName: string;
    bookedBy: string;
    startTime: string;
    endTime: string;
    message: string;
}

//-----
// Events the SERVER sends (emits) to all connected CLIENTS
// Syntax reminder:
//   eventName: (parameterName: ParameterType) => void;
//   - 'eventName' is the exact string name used in io.emit('eventName', data)
//   - '(payload: ...) => void' describes a function signature that takes the payload and returns nothing (void)
export interface ServerToClientEvents {
    bookingCreated: (payload: BookingNotificationPayload) => void;
    bookingUpdated: (payload: BookingNotificationPayload) => void;
    bookingDeleted: (payload: BookingNotificationPayload) => void;
}

//-----
// Events the CLIENT can send (emit) to the SERVER
// Syntax reminder:
//   '{}' is an empty object type meaning the server currently does not expect any custom events from clients
//   (all booking actions go through REST HTTP endpoints first, then Socket.IO broadcasts the result).
export interface ClientToServerEvents {}

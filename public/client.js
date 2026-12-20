// Initialize the Socket.IO client connection.
// Calling io() with no URL automatically connects to the same host and port that served index.html.
const socket = io();

// Cache DOM element references once so event handlers can update them quickly
const statusEl = document.getElementById('connection-status');
const notificationsList = document.getElementById('notifications');

// Format and prepend incoming booking notifications to the top of the list.
// Security note: textContent is used instead of innerHTML so any text in data.message
// is rendered as plain text rather than executable HTML (prevents XSS attacks).
// Timestamp note: data.startTime and data.endTime are kept in UTC ISO-8601 format (...Z)
// to match MongoDB, Postman payloads, and server logs.
// (To display browser local time instead, wrap them in: new Date(data.startTime).toLocaleString())
function addBookingNotification(icon, data) {
    const li = document.createElement('li');
    const now = new Date().toISOString();

    li.textContent = `[${now}] ${icon} ${data.message} | Time: ${data.startTime} – ${data.endTime} | ID: ${data.bookingId}`;

    // prepend() inserts the newest notification at the top of the <ul> list
    notificationsList.prepend(li);
}

//----- Built-in Socket.IO Connection Events -----
// 'connect' fires automatically once the WebSocket handshake succeeds and socket.id is assigned
socket.on('connect', () => {
    statusEl.textContent = `Connected (${socket.id})`;
    statusEl.className = 'status-connected';
});

// 'disconnect' fires if the server stops or the network connection is lost
socket.on('disconnect', () => {
    statusEl.textContent = 'Disconnected';
    statusEl.className = 'status-disconnected';
});

//----- Custom Application Events -----
// Event names must match ServerToClientEvents defined in src/types/socketEvents.ts
socket.on('bookingCreated', (data) => {
    addBookingNotification('✅', data);
});

socket.on('bookingUpdated', (data) => {
    addBookingNotification('✏️', data);
});

socket.on('bookingDeleted', (data) => {
    addBookingNotification('❌', data);
});

# Komplett API-referens & Postman-facit

> Denna fil genereras automatiskt från `docs/postman/Book Coworking Space API.postman_collection.json` och `docs/postman/Book Coworking - Local.postman_environment.json`.

## Postman Environment (`Book Coworking - Local`)

| Variabel | Beskrivning / Initialt värde |
| :--- | :--- |
| `baseUrl` | `-` |
| `token` | `<JWT-token>` |
| `superAdminToken` | `<JWT-token>` |
| `superAdminId` | `-` |
| `aliceToken` | `<JWT-token>` |
| `aliceId` | `-` |
| `bobToken` | `<JWT-token>` |
| `bobId` | `-` |
| `charlieToken` | `<JWT-token>` |
| `charlieId` | `-` |
| `roomAlphaId` | `-` |
| `roomBetaId` | `-` |
| `davidToken` | `<JWT-token>` |
| `davidId` | `-` |
| `emmaToken` | `<JWT-token>` |
| `emmaId` | `-` |
| `roomGammaId` | `-` |
| `davidBookingId` | `-` |
| `emmaBookingId` | `-` |

---

## 01 System

### Health check
* **Metod & URL:** `GET {{baseUrl}}/health`
* **Auth:** `No Auth`

### Login Superadmin
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "superadmin",
  "password": "SuperSecretPassword123"
}
```

### Inspect: Get All Users (Superadmin)
* **Metod & URL:** `GET {{baseUrl}}/users`
* **Auth:** `bearer`

### Inspect: Get All Rooms (Superadmin)
* **Metod & URL:** `GET {{baseUrl}}/rooms`
* **Auth:** `bearer`

### Inspect: Get All Bookings (Superadmin)
* **Metod & URL:** `GET {{baseUrl}}/bookings`
* **Auth:** `bearer`

### Cleanup: Delete First Booking
* **Metod & URL:** `DELETE {{baseUrl}}/bookings/{{cleanupId}}`
* **Auth:** `bearer`

### Cleanup: Delete First Room
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/{{cleanupId}}`
* **Auth:** `bearer`

### Cleanup: Delete Non-Superadmin User
* **Metod & URL:** `DELETE {{baseUrl}}/users/{{cleanupId}}`
* **Auth:** `bearer`

## 02 Auth

### Login Superadmin
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "superadmin",
  "password": "SuperSecretPassword123"
}
```

### Register User Alice
* **Metod & URL:** `POST {{baseUrl}}/register`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "alice",
  "password": "UserPassword123"
}
```

### Login User Alice
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "alice",
  "password": "UserPassword123"
}
```

## 03 Get All Users test 40x/200

### Get All Users (No token - 401 unauthorized)
* **Metod & URL:** `GET {{baseUrl}}/users`
* **Auth:** `No Auth`

### Get All Users (Alice - 403 forbidden)
* **Metod & URL:** `GET {{baseUrl}}/users`
* **Auth:** `bearer`

### Get All Users (Admin - 200 ok)
* **Metod & URL:** `GET {{baseUrl}}/users`
* **Auth:** `bearer`

## 04 Manage Users (Admin)

### Register User Bob
* **Metod & URL:** `POST {{baseUrl}}/register`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "bob",
  "password": "UserPassword123"
}
```

### Login User Bob
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "bob",
  "password": "UserPassword123"
}
```

### Update User Role (Bob -> Admin)
* **Metod & URL:** `PATCH {{baseUrl}}/users/{{bobId}}/role`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
    "role": "Admin"
}
```

### Delete Admin (Bob) 200 ok
* **Metod & URL:** `DELETE {{baseUrl}}/users/{{bobId}}`
* **Auth:** `bearer`

### Delete User (Alice) 200 ok
* **Metod & URL:** `DELETE {{baseUrl}}/users/{{aliceId}}`
* **Auth:** `bearer`

### Delete superAdmin (403 forbidden)
* **Metod & URL:** `DELETE {{baseUrl}}/users/{{superAdminId}}`
* **Auth:** `bearer`

## 05 Rooms - Setup

### Register User Charlie
* **Metod & URL:** `POST {{baseUrl}}/register`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "charlie",
  "password": "UserPassword123"
}
```

### Login User Charlie
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "charlie",
  "password": "UserPassword123"
}
```

## 06 Rooms - Create (POST)

### Create Room (No token - 401 unauthorized)
* **Metod & URL:** `POST {{baseUrl}}/rooms`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "name": "Conference Room Alpha",
  "capacity": 10,
  "type": "conference"
}
```

### Create Room (Charlie - 403 forbidden)
* **Metod & URL:** `POST {{baseUrl}}/rooms`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Conference Room Alpha",
  "capacity": 10,
  "type": "conference"
}
```

### Create Room (Invalid body - 400 bad request)
* **Metod & URL:** `POST {{baseUrl}}/rooms`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "",
  "capacity": 0,
  "type": "kitchen"
}
```

### Create Room Conference (Admin - 201 created)
* **Metod & URL:** `POST {{baseUrl}}/rooms`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Conference Room Alpha",
  "capacity": 10,
  "type": "conference"
}
```

### Create Room Workspace (Admin - 201 created)
* **Metod & URL:** `POST {{baseUrl}}/rooms`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Workspace Beta",
  "capacity": 4,
  "type": "workspace"
}
```

## 07 Rooms - Read (GET)

### Get All Rooms (No token - 401 unauthorized)
* **Metod & URL:** `GET {{baseUrl}}/rooms`
* **Auth:** `No Auth`

### Get All Rooms (Charlie - 200 ok)
* **Metod & URL:** `GET {{baseUrl}}/rooms`
* **Auth:** `bearer`

### Get Room by ID (Charlie - 200 ok)
* **Metod & URL:** `GET {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`

### Get Room by ID (Not found - 404)
* **Metod & URL:** `GET {{baseUrl}}/rooms/000000000000000000000000`
* **Auth:** `bearer`

### Get Room by ID (Invalid ID format - 400 bad request)
* **Metod & URL:** `GET {{baseUrl}}/rooms/invalid-id-123`
* **Auth:** `bearer`

## 08 Rooms - Update (PUT)

### Update Room (No token - 401 unauthorized)
* **Metod & URL:** `PUT {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "name": "Conference Room Alpha (Updated)",
  "capacity": 12,
  "type": "conference"
}
```

### Update Room (Charlie - 403 forbidden)
* **Metod & URL:** `PUT {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Conference Room Alpha (Updated)",
  "capacity": 12,
  "type": "conference"
}
```

### Update Room (Invalid body - 400 bad request)
* **Metod & URL:** `PUT {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "",
  "capacity": -5,
  "type": "sauna"
}
```

### Update Room (Not found - 404)
* **Metod & URL:** `PUT {{baseUrl}}/rooms/000000000000000000000000`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Ghost Room",
  "capacity": 8,
  "type": "conference"
}
```

### Update Room (Admin - 200 ok)
* **Metod & URL:** `PUT {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Workspace Alpha (Updated)",
  "capacity": 12,
  "type": "workspace"
}
```

## 09 Rooms - Delete (DELETE)

### Delete Room (No token - 401 unauthorized)
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `No Auth`

### Delete Room (Charlie - 403 forbidden)
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`

### Delete Room (Not found - 404)
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/000000000000000000000000`
* **Auth:** `bearer`

### Delete Room Alpha (Admin - 200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`

### Delete Room Beta (Admin - 200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/{{roomBetaId}}`
* **Auth:** `bearer`

## 10 Rooms - Cleanup

### Delete User (Charlie - 200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/users/{{charlieId}}`
* **Auth:** `bearer`

## 11 Bookings - Setup

### Register User David
* **Metod & URL:** `POST {{baseUrl}}/register`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{"username": "david", "password": "UserPassword123"}
```

### Register User Emma
* **Metod & URL:** `POST {{baseUrl}}/register`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{"username": "emma", "password": "UserPassword123"}
```

### Login User David
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{"username": "david", "password": "UserPassword123"}
```

### Login User Emma
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{"username": "emma", "password": "UserPassword123"}
```

### Create Room Gamma (Admin - 201 created)
* **Metod & URL:** `POST {{baseUrl}}/rooms`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{"name": "Conference Room Gamma", "capacity": 8, "type": "conference"}
```

## 12 Booking - Create (POST)

### Create Booking (No token - 401 unauthorized)
* **Metod & URL:** `POST {{baseUrl}}/bookings`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "roomId": "{{roomGammaId}}",
  "startTime": "2026-12-22T09:00:00.000Z",
  "endTime": "2026-12-22T10:00:00.000Z"
}
```

### Create Booking (Invalid dates - 400 bad request)
* **Metod & URL:** `POST {{baseUrl}}/bookings`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "roomId": "{{roomGammaId}}",
  "startTime": "2026-12-22T12:00:00.000Z",
  "endTime": "2026-12-22T10:00:00.000Z"
}
```

### Create Booking David (201 created)
* **Metod & URL:** `POST {{baseUrl}}/bookings`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "roomId": "{{roomGammaId}}",
  "startTime": "2026-12-22T09:00:00.000Z",
  "endTime": "2026-12-22T11:00:00.000Z"
}
```

### Create Booking Emma (Overlap - 409 conflict)
* **Metod & URL:** `POST {{baseUrl}}/bookings`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "roomId": "{{roomGammaId}}",
  "startTime": "2026-12-22T10:00:00.000Z",
  "endTime": "2026-12-22T12:00:00.000Z"
}
```

### Create Booking Emma (201 created)
* **Metod & URL:** `POST {{baseUrl}}/bookings`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "roomId": "{{roomGammaId}}",
  "startTime": "2026-12-23T11:00:00.000Z",
  "endTime": "2026-12-23T12:00:00.000Z"
}
```

## 13 Bookings - Read (GET)

### Get Bookings David (Own only - 200 ok)
* **Metod & URL:** `GET {{baseUrl}}/bookings`
* **Auth:** `bearer`

### Get All Bookings Superadmin (All - 200 ok)
* **Metod & URL:** `GET {{baseUrl}}/bookings`
* **Auth:** `bearer`

## 14 Bookings - Update (PUT)

### Update Emma's Booking as David (403 forbidden)
* **Metod & URL:** `PUT {{baseUrl}}/bookings/{{emmaBookingId}}`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "roomId": "{{roomGammaId}}",
  "startTime": "2026-12-23T13:00:00.000Z",
  "endTime": "2026-12-23T14:00:00.000Z"
}
```

### Update Own Booking David (200 ok)
* **Metod & URL:** `PUT {{baseUrl}}/bookings/{{davidBookingId}}`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "roomId": "{{roomGammaId}}",
  "startTime": "2026-12-22T14:00:00.000Z",
  "endTime": "2026-12-22T16:00:00.000Z"
}
```

## 15 Bookings - Delete (DELETE)

### Delete Emma's Booking as David (403 forbidden)
* **Metod & URL:** `DELETE {{baseUrl}}/bookings/{{emmaBookingId}}`
* **Auth:** `bearer`

### Delete Own Booking David (200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/bookings/{{davidBookingId}}`
* **Auth:** `bearer`

### Delete Emma's Booking as Admin (200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/bookings/{{emmaBookingId}}`
* **Auth:** `bearer`

## 16 Bookings - Cleanup

### Delete Room Gamma (Admin - 200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/{{roomGammaId}}`
* **Auth:** `bearer`

### Delete User David (Admin - 200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/users/{{davidId}}`
* **Auth:** `bearer`

### Delete User Emma (Admin - 200 ok)
* **Metod & URL:** `DELETE {{baseUrl}}/users/{{emmaId}}`
* **Auth:** `bearer`

## 17 Redis Cache Demo

### 1. Login Superadmin
* **Metod & URL:** `POST {{baseUrl}}/login`
* **Auth:** `No Auth`
* **Body (JSON):**
```json
{
  "username": "superadmin",
  "password": "SuperSecretPassword123"
}
```

### 2. Seed Conference Room Alpha (Invalidates Cache)
* **Metod & URL:** `POST {{baseUrl}}/rooms`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Conference Room Alpha",
  "capacity": 10,
  "type": "conference"
}
```

### 3. Get All Rooms (1st - Cache MISS)
* **Metod & URL:** `GET {{baseUrl}}/rooms`
* **Auth:** `bearer`

### 4. Get All Rooms (2nd - Cache HIT)
* **Metod & URL:** `GET {{baseUrl}}/rooms`
* **Auth:** `bearer`

### 5. Get Room Alpha by ID (1st - Cache MISS)
* **Metod & URL:** `GET {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`

### 6. Get Room Alpha by ID (2nd - Cache HIT)
* **Metod & URL:** `GET {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`

### 7. Update Room Alpha (Invalidates Both Caches)
* **Metod & URL:** `PUT {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`
* **Body (JSON):**
```json
{
  "name": "Workspace Alpha (Updated)",
  "capacity": 6,
  "type": "workspace"
}
```

### 8. Get All Rooms (After Update - Cache MISS)
* **Metod & URL:** `GET {{baseUrl}}/rooms`
* **Auth:** `bearer`

### 9. Cleanup: Delete Room Alpha (Invalidates Cache)
* **Metod & URL:** `DELETE {{baseUrl}}/rooms/{{roomAlphaId}}`
* **Auth:** `bearer`


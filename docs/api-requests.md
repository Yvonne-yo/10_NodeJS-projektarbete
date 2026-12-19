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

---

## 01 System

### Health check
* **Metod & URL:** `GET {{baseUrl}}/health`
* **Auth:** `No Auth`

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

### Get All Rooms (Charlie - 200 ok) Copy
* **Metod & URL:** `GET {{baseUrl}}/rooms`
* **Auth:** `bearer`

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


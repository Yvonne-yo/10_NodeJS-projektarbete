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


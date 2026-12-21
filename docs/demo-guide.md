# Presentations- och demoguide – Book Coworking Space

Detta dokument beskriver upplägget för demonstrationen av backend-plattformen **Book Coworking Space** (Node.js, Express 5, TypeScript, MongoDB, Redis och Socket.IO).

## 1. Förberedelser inför demo
1. **Databas & Cache (Docker):**
   - MongoDB körs på port `27018` (`coworking-mongo`).
   - Redis körs på port `6379` (`coworking-redis`).
2. **Backend-server:**
   - Startas lokalt med `npm run tsdev` på `http://localhost:3000`.
   - Vid uppstart valideras miljövariabler (`env.ts`) och en initial `superadmin` skapas automatiskt om den inte redan finns (`seedAdmin.ts`).
3. **Klientvyer:**
   - **Webbläsare (Chrome):** Två flikar öppna mot `http://localhost:3000/` sida vid sida (delad vy) för att visa att Socket.IO skickar realtidsnotifieringar till samtliga anslutna klienter samtidigt.
   - **Postman:** Collection `Book Coworking Space API` med environment `Book Coworking - Local` aktiverat.

---

## 2. Demoflöde i Postman & Webbläsare

### Steg 1: Systemstatus & Admin-inloggning (`01 System`)
- `GET /health` – Verifierar att API-servern svarar `200 OK`.
- `POST /login` (Superadmin) – Visar hur JWT-token genereras och sparas i Postman-variabeln `{{superAdminToken}}`.

### Steg 2: Rollbaserad åtkomstkontroll – RBAC (`03`–`04 Users`)
- Visar skillnaden mellan oautentiserade anrop (`401 Unauthorized`), vanlig användare (`403 Forbidden`) och administratör (`200 OK`).
- Visar hur en användare registreras som `User` som standard (`POST /register`), kan uppgraderas till `Admin` (`PATCH /users/:id/role`) och hur `superadmin`-kontot är skyddat mot radering (`403 Forbidden`).

### Steg 3: Bokningsflöde & Realtidsnotifieringar (`11`–`16 Bookings`)
- **Setup:** Registrerar testanvändare (`david`, `emma`) och skapar ett konferensrum (`Conference Room Gamma`).
- **Validering & Konflikthantering:**
  - Ogiltigt datumintervall returnerar `400 Bad Request` (ingen Socket.IO-notis skickas).
  - Lyckad bokning (`POST /bookings`) returnerar `201 Created` och triggar `bookingCreated` i realtid i båda webbläsarflikarna.
  - Överlappande bokning på samma rum och tid blockeras med `409 Conflict` (ingen notis skickas).
- **Behörighet & Ägarskap:**
  - `GET /bookings` visar att en `User` endast ser sina egna bokningar medan `Admin` ser samtliga.
  - Försök att ändra/ta bort en annan användares bokning blockeras med `403 Forbidden`.
  - Uppdatering (`PUT /bookings/:id`) och borttagning (`DELETE /bookings/:id`) triggar `bookingUpdated` respektive `bookingDeleted` i realtid med fullständig bokningsinformation.

### Steg 4: Prestanda & Caching med Redis (`17 Redis Cache Demo`)
- Visar `Cache MISS` vid första hämtningen av rum (`GET /rooms`) då data läses från MongoDB och lagras i Redis med TTL.
- Visar `Cache HIT` vid efterföljande hämtning då svaret hämtas direkt ur Redis-cachen.
- Visar automatisk cache-invalidering vid uppdatering/radering (`PUT` / `DELETE /rooms/:id`) så att klienter aldrig får gammal data.

---

## 3. Arkitektur & Kodgenomgång
Genomgång av projektets modulära uppbyggnad i `src/`:
- **Start & Server (`server.ts`, `app.ts`):** Hur en gemensam `http.Server` delas mellan Express 5 och Socket.IO, samt middleware-ordning (`helmet`, request-loggning, `express.json()`, `express.static`, routes, global felhantering).
- **Autentisering & RBAC (`authController.ts`, `authMiddleware.ts`, `roles.ts`):** Lösenordshashning med `bcrypt`, verifiering av JWT samt roll- och behörighetskontroll.
- **Bokningslogik & Realtid (`bookingController.ts`, `config/socket.ts`, `types/socketEvents.ts`):** Tidsöverlappskontroll i Mongoose och typade Socket.IO-händelser (`ServerToClientEvents`).
- **Caching & Loggning (`roomController.ts`, `config/redis.ts`, `utils/logger.ts`):** Cache-aside-mönstret med Redis (inklusive graceful fallback) och strukturerad loggning med Winston.

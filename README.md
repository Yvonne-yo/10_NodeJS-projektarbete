## Välkommen till mitt projektarbete Bygga en Bokningsplattform för en Coworking Space i Node.js 2026!
Projektarbete i kursen:
* Backend-utveckling NodeJs
## Innehållsförteckning
- Projektbeskrivning
- Installera och starta projektet
- Om implementationen
  - Projektimplementation
  - Projektstruktur

## <a id="proj"></a>Projektbeskrivning
### Översikt
I detta projekt byggs backend för en Bokningsplattform för en Coworking Space. Plattformen ska låta användare registrera sig, logga in, och boka arbetsplatser eller konferensrum. Administratörer ska kunna hantera användare, rum och bokningar.

## Funktionella krav

### 1. Användarroller

- **Vanlig användare (User):**
  - Kan registrera sig, logga in och se sina bokningar.
  - Kan skapa, uppdatera och ta bort sina egna bokningar.
- **Administratör (Admin):**
  - Kan hantera rum (lägga till, uppdatera och ta bort).
  - Kan se alla användare och deras bokningar.
  - Kan hantera användare (ta bort användarkonton).

### 2. Funktionalitet

1. **Autentisering och Auktorisering**
   - Användare ska kunna registrera sig och logga in via API:et.
   - JWT ska användas för att autentisera och skydda rutter.
   - Endast admin ska kunna hantera rum och andra användare.
2. **Rumshantering**
   - Admin ska kunna skapa rum med följande fält:
     - Namn (t.ex., "Konferensrum 1").
     - Kapacitet (antal personer rummet rymmer).
     - Typ (t.ex., "arbetsplats" eller "konferensrum").
3. **Bokningar**
   - En användare ska kunna boka ett rum genom att ange:
     - Rum-ID.
     - Datum och tid för bokningen (start och slut).
   - Systemet ska kontrollera att rummet är ledigt innan bokningen sparas.
4. **Notifieringar**
   - Skicka realtidsnotifieringar till användare när en bokning skapas eller ändras.
5. **Loggning och Felhantering**
   - Implementera loggning för att övervaka systemet.
   - Hantera vanliga fel som att boka ett upptaget rum eller ange ogiltiga datum.

## Teknikstack

- **Språk:** JavaScript eller TypeScript (valfritt, bedöms lika).
- **Backend:** Node.js med Express.js.
- **Databas**
- **Autentisering:** JWT och bcrypt.
- **Caching:** Redis för att optimera hantering av ofta efterfrågade data (t.ex., rum).
- **Realtidskommunikation:** WebSocket (via socket.io) för notifieringar.
- **Deployment:** Heroku eller annan molnplattform.

## Projektkrav

### 1. API-specifikation

**Autentisering**

- `POST /register`: Registrera en ny användare.
- `POST /login`: Logga in och få en JWT-token.

**Rumshantering (Endast Admin)**

- `POST /rooms`: Skapa ett nytt rum.
- `GET /rooms`: Hämta en lista över alla rum.
- `PUT /rooms/:id`: Uppdatera ett rum.
- `DELETE /rooms/:id`: Ta bort ett rum.

**Bokningar**

- `POST /bookings`: Skapa en ny bokning.
- `GET /bookings`: Hämta användarens bokningar (User) eller alla bokningar (Admin).
- `PUT /bookings/:id`: Uppdatera en bokning (endast skaparen eller Admin).
- `DELETE /bookings/:id`: Ta bort en bokning (endast skaparen eller Admin).

**Notifieringar**

- Implementera realtidsnotifieringar när:
  - En bokning skapas.
  - En bokning ändras eller tas bort.

### 2. Databasstruktur

**Users**
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['User', 'Admin'], default: 'User' },
});

**Rooms**
const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  capacity: { type: Number, required: true },
  type: { type: String, enum: ['workspace', 'conference'], required: true },
});

**Bookings**
const bookingSchema = new mongoose.Schema({
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
});

## Leverabler

1. **Kod**
   - Projektets kod organiserad enligt en modulär struktur.
   - En Git-repo-länk eller en zip-fil med hela projektet.
2. **Dokumentation**
   - README.md med:
     - Kort beskrivning av projektet.
     - Instruktioner för att köra projektet lokalt.
     - API-dokumentation (rutter, metoder, förfrågningskroppar, och svar).
3. **Deployad Applikation**
   - En publik URL till den deployade applikationen (t.ex., Heroku).

## Bedömningskriterier

1. **Funktionalitet (50%)**
   - Uppfyller alla krav (autentisering, RBAC, bokningslogik, etc.).
   - Realtidsnotifieringar fungerar korrekt.
2. **Kodkvalitet (20%)**
   - Ren, läsbar och välstrukturerad kod.
   - Följande av best practices för Node.js och Express.
3. **Dokumentation (10%)**
   - README-filen är tydlig och informativ.
4. **Deployment (20%)**
   - Applikationen är korrekt deployad och tillgänglig online.

### Projektredovising
Projektredovisning Demo av Bokningsplattformen för en Coworking Space och kod 2026-12-21

## Installera och starta projektet lokalt
1) Github repo:<br>
git clone https://github.com/Yvonne-yo/10_NodeJS-projektarbete.git

2) Öppna VScode
* Öppna mappen projekt_BookCoworkingSpace
3) Förbered miljövariabler:
* Kopiera .env.example till en ny fil som heter .env i projektets rotmapp.
4) Starta MongoDB i Docker:
* `docker run -d --name coworking-mongo -p 27018:27017 mongo:8`
5) Starta Redis i Docker (valfritt – applikationen fungerar även utan Redis):
* `docker run -d --name coworking-redis -p 6379:6379 redis:7`
6) Öppna terminalen (Git Bash)
* Installera alla paket genom att köra kommando:<br>
npm install
* Starta utvecklingsservern genom att köra kommando:<br>
npm run tsdev
7) Öppna applikationen i webläsaren:<br>
http://localhost:3000/

Nu hälsas du välkommen till Book Coworking Space!

## Om implementationen
### Projektimplementation:<br>
* **Runtime:** Node.js (ES Modules)<br>
* **Paket- och byggverktyg:** npm <br>
* **Språk:** TypeScript<br>
* **Ramverk:** Express 5<br>
* **Databas:** MongoDB med Mongoose (körs lokalt i Docker på port 27018)
* **Caching:** Redis databas (körs lokalt i Docker på port 6379) (valfritt med graceful fallback om `REDIS_URL` saknas)
* **Autentisering & Säkerhet:** bcrypt (lösenordshantering), jsonwebtoken (JWT) och helmet (säkerhet för headers)
* **Loggning:** Winston (loggar till konsol samt `logs/combined.log` och `logs/error.log`)
* **Notifieringar** Socket.IO (Realtidsnotifieringar visas på index.html när bokningar skapas, ändras och tas bort.)

### Designbeslut & rollhantering:<br>
- **Säker rollhantering & Superadmin-seeding:**
  - Vid serverstart skapas automatiskt en initial administratör `SUPERADMIN_USERNAME` med rollen `Admin` från miljövariabler, om den inte redan finns. Detta fungerar både lokalt och på Render utan manuell terminaltillgång.
  - Publik registrering (`POST /register`) skapar alltid konton med rollen `User` för att förhindra obehörig rolleskalering.
  - Administratörer kan hantera användare via `GET /users`, `DELETE /users/:id` samt uppgradera/nedgradera användarroller via `PATCH /users/:id/role`.
  - `superadmin`-kontot är skyddat i koden mot att raderas eller få sin `Admin`-roll borttagen.

### API-dokumentation:<br>

| Resurs | Metod | Endpoint | Behörighet | Request Body | Svar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **System** | `GET` | `/health` | Publik | – | `200 OK` (API-status) |
| **Auth** | `POST` | `/register` | Publik | `username`, `password` | `201 Created` (skapat användarobjekt) |
| **Auth** | `POST` | `/login` | Publik | `username`, `password` | `200 OK` (JWT-token & användarinfo) |
| **Users** | `GET` | `/users` | `Admin` | – | `200 OK` (lista med alla användare) |
| **Users** | `PATCH` | `/users/:id/role` | `Admin` | `role` (`"User"` \| `"Admin"`) | `200 OK` (uppdaterad användare) |
| **Users** | `DELETE` | `/users/:id` | `Admin` | – | `200 OK` (bekräftelse på radering) |
| **Rooms** | `GET` | `/rooms` | `User`, `Admin` | – | `200 OK` (lista med alla rum) |
| **Rooms** | `GET` | `/rooms/:id` | `User`, `Admin` | – | `200 OK` (detaljer för ett rum) |
| **Rooms** | `POST` | `/rooms` | `Admin` | `name`, `capacity`, `type` | `201 Created` (skapat rum) |
| **Rooms** | `PUT` | `/rooms/:id` | `Admin` | `name`, `capacity`, `type` | `200 OK` (uppdaterat rum) |
| **Rooms** | `DELETE` | `/rooms/:id` | `Admin` | – | `200 OK` (bekräftelse på radering) |
| **Bookings** | `GET` | `/bookings` | `User` (egna), `Admin` (alla) | – | `200 OK` (lista med bokningar) |
| **Bookings** | `POST` | `/bookings` | `User`, `Admin` | `roomId`, `startTime`, `endTime` | `201 Created` (skapad bokning) |
| **Bookings** | `PUT` | `/bookings/:id` | `User` (egna), `Admin` (alla) | `roomId`, `startTime`, `endTime` | `200 OK` (uppdaterad bokning) |
| **Bookings** | `DELETE` | `/bookings/:id` | `User` (egna), `Admin` (alla) | – | `200 OK` (bekräftelse på radering) |


### Fördjupningsdokument i /docs
* [Testdata och demokonton](./docs/testdata.md)
* [Komplett API-referens (Postman)](./docs/api-requests.md) – Genereras automatiskt från Postman-exporterna i `docs/postman/` med kommandot:
  ```bash
  npm run docs:postman
  ```
* [Presentations- och demoguide (20 min)](./docs/demo-guide.md)


### NodeJS Projektstruktur: 
Filerna innehåller kod och kommentarer i en god struktur.<br>
Kommentarerna kompletterar koden och bidrar till förståelsen. Eftersom detta är ett utbildningsprojekt är kommentarerna mer utförliga på sina ställen, än vad som krävs för en erfaren utvecklare. På andra ställen bidrar de till att koden blir lättare att underhålla.

README.md<br>

.env<br>
.env.example<br>
.gitignore<br>
package.json<br>
tsconfig.json<br>

docs/<br>
api-requests.md<br>
demo-guide.md<br>
testdata.md<br>
/postman/Book Coworking - Local.postman_environment.json<br>
/postman/Book Coworking Space API.postman_collection.json<br>

logs/<br>
combined.log<br>
error.log<br>

public/<br>
android-chrome-192x192.png<br>
client.js<br>
favicon.ico<br>
index.html<br>
style.css<br>

src/<br>
app.ts<br>
server.ts<br>

src/config/<br>
appConfig.ts<br>
db.ts<br>
env.ts<br>
redis.ts<br>
roles.ts<br>
rooms.ts<br>
socket.ts<br>

src/controllers/<br>
authController.ts<br>
bookingController.ts<br>
roomController.ts<br>
userController.ts<br>

src/middlewares/<br>
authMiddleware.ts<br>
errorMiddleware.ts<br>
loggerMiddleware.ts<br>

src/models/<br>
bookingModel.ts<br>
roomModel.ts<br>
userModel.ts<br>

src/routes/<br>
authRoutes.ts<br>
bookingRoutes.ts<br>
roomRoutes.ts<br>
userRoutes.ts<br>

src/scripts/<br>
generatePostmanDocs.ts<br>

src/types<br>
express.d.ts<br>
socketEvents.ts<br>

src/utils/<br>
logger.ts<br>
seedAdmin.ts<br>

### SLUT

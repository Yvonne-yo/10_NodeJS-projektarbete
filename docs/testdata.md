### Testanvändare (Demo Personas)

| `username` | `password` | `role` | Syfte i tester och demo |
| :--- | :--- | :--- | :--- |
| `superadmin` | `SuperSecretPassword123` | `Admin` | Skapas automatiskt vid start; hanterar rum, användare och alla bokningar |
| `alice` | `UserPassword123` | `User` | Primär testanvändare; testar behörighetsgränser (`403`) och radering av konto |
| `bob` | `UserPassword123` | `User` | Sekundär användare; testar rolluppdatering (`PATCH`) och radering av konto |
| `charlie` | `UserPassword123` | `User` | Testanvändare för rumshantering; testar läsrättigheter (`200`) och behörighetsgränser (`403`) |
| `david` | `UserPassword123` | `User` | Primär testanvändare för bokningar; testar att skapa, läsa egna och uppdatera bokningar |
| `emma` | `UserPassword123` | `User` | Sekundär testanvändare för bokningar; testar dubbelbokning (`409`) och ägarskapsskydd (`403`) |

---

### Exempelrum (Testdata för `/rooms` och `/bookings`)

| `name` | `capacity` | `type` | Syfte i tester och demo |
| :--- | :--- | :--- | :--- |
| `Conference Room Alpha` | `10` | `conference` | Primärt testrum; används för att testa `GET`, `PUT` (uppdateras till `Workspace Alpha (Updated)`) och `DELETE` |
| `Workspace Beta` | `4` | `workspace` | Sekundärt testrum; verifierar att rumstypen `workspace` godkänns och att lista/ID-filtrering fungerar |
| `Conference Room Gamma` | `8` | `conference` | Testrum för bokningssviten (`/bookings`); används för att testa bokningar, överlapp (`409`) och radering |

---

### Exempelbokningar (Testdata för `/bookings`)

| Användare | Rum | `startTime` (UTC) | `endTime` (UTC) | Syfte i tester och demo |
| :--- | :--- | :--- | :--- | :--- |
| `david` | `Conference Room Gamma` | `2026-12-22T09:00:00.000Z` | `2026-12-22T11:00:00.000Z` | Giltig bokning (`201 Created`); uppdateras senare till `14:00–16:00` (`200 OK`) |
| `emma` | `Conference Room Gamma` | `2026-12-22T10:00:00.000Z` | `2026-12-22T12:00:00.000Z` | Överlappande tid som stoppas av dubbelbokningsskyddet (`409 Conflict`) |
| `emma` | `Conference Room Gamma` | `2026-12-23T11:00:00.000Z` | `2026-12-23T12:00:00.000Z` | Giltig bokning på ledig tid (`201 Created`); används för att testa ägarskapsskydd (`403 Forbidden`) |

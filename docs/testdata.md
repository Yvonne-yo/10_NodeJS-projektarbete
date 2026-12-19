### Testanvändare (Demo Personas)

| `username` | `password` | `role` | Syfte i tester och demo |
| :--- | :--- | :--- | :--- |
| `superadmin` | `SuperSecretPassword123` | `Admin` | Skapas automatiskt vid start; hanterar rum, användare och alla bokningar |
| `alice` | `UserPassword123` | `User` | Primär testanvändare; testar behörighetsgränser (`403`) och radering av konto |
| `bob` | `UserPassword123` | `User` | Sekundär användare; testar rolluppdatering (`PATCH`) och radering av konto |
| `charlie` | `UserPassword123` | `User` | Testanvändare för rumshantering; testar läsrättigheter (`200`) och behörighetsgränser (`403`) |

---

### Exempelrum (Testdata för `/rooms`)

| `name` | `capacity` | `type` | Syfte i tester och demo |
| :--- | :--- | :--- | :--- |
| `Conference Room Alpha` | `10` | `conference` | Primärt testrum; används för att testa `GET`, `PUT` (uppdateras till `Workspace Alpha (Updated)`) och `DELETE` |
| `Workspace Beta` | `4` | `workspace` | Sekundärt testrum; verifierar att rumstypen `workspace` godkänns och att lista/ID-filtrering fungerar |

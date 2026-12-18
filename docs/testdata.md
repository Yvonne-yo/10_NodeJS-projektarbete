### Testanvändare (Demo Personas)

| `username` | `password` | `role` | Syfte i tester och demo |
| :--- | :--- | :--- | :--- |
| `superadmin` | `SuperSecretPassword123` | `Admin` | Skapas automatiskt vid start; hanterar rum, användare och alla bokningar |
| `alice` | `UserPassword123` | `User` | Primär testanvändare; bokar rum och testar behörighetsgränser (`403`) |
| `bob` | `UserPassword123` | `User` | Sekundär användare; testar dubbelbokningar (`409`) och radering av konto |


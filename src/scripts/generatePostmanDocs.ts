import fs from 'node:fs';
import path from 'node:path';

interface PostmanItem {
    name: string;
    item?: PostmanItem[];
    request?: {
        method: string;
        url: { raw: string } | string;
        auth?: { type: string };
        body?: { mode: string; raw?: string };
    };
}

const collectionPath = path.join(import.meta.dirname, '..', '..', 'docs', 'postman', 'Book Coworking Space API.postman_collection.json');
const envPath = path.join(import.meta.dirname, '..', '..', 'docs', 'postman', 'Book Coworking - Local.postman_environment.json');
const outputPath = path.join(import.meta.dirname, '..', '..', 'docs', 'api-requests.md');

const collection = JSON.parse(fs.readFileSync(collectionPath, 'utf-8'));
const environment = fs.existsSync(envPath) ? JSON.parse(fs.readFileSync(envPath, 'utf-8')) : null;

let md = `# Komplett API-referens & Postman-facit\n\n`;
md += `> Denna fil genereras automatiskt från \`docs/postman/Book Coworking Space API.postman_collection.json\` och \`docs/postman/Book Coworking - Local.postman_environment.json\`.\n\n`;

// Document environment variables
if (environment && Array.isArray(environment.values)) {
    md += `## Postman Environment (\`${environment.name}\`)\n\n`;
    md += `| Variabel | Beskrivning / Initialt värde |\n| :--- | :--- |\n`;
    for (const v of environment.values) {
        const val = v.key.toLowerCase().includes('token') ? '`<JWT-token>`' : `\`${v.value || '-'}\``;
        md += `| \`${v.key}\` | ${val} |\n`;
    }
    md += `\n---\n\n`;
}

// Render folders and requests recursively
function renderItems(items: PostmanItem[], headingLevel = 2): void {
    const hashes = '#'.repeat(headingLevel);
    for (const entry of items) {
        if (entry.item) {
            md += `${hashes} ${entry.name}\n\n`;
            renderItems(entry.item, headingLevel + 1);
        } else if (entry.request) {
            const rawUrl = typeof entry.request.url === 'string' ? entry.request.url : entry.request.url?.raw || '';
            const authType = entry.request.auth?.type || 'No Auth';
            md += `${hashes} ${entry.name}\n`;
            md += `* **Metod & URL:** \`${entry.request.method} ${rawUrl}\`\n`;
            md += `* **Auth:** \`${authType}\`\n`;
            if (entry.request.body?.raw) {
                md += `* **Body (JSON):**\n\`\`\`json\n${entry.request.body.raw.trim()}\n\`\`\`\n`;
            }
            md += `\n`;
        }
    }
}

renderItems(collection.item || []);
fs.writeFileSync(outputPath, md, 'utf-8');
console.log('Generated docs/api-requests.md successfully.');

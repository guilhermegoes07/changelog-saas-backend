import { JsonDB, Config } from 'node-json-db';

const db = new JsonDB(new Config("changelogDB", true, true, '/'));

async function setupDatabase() {
    if (!await db.exists("/users")) {
        await db.push("/users", []);
    }
    if (!await db.exists("/projects")) {
        await db.push("/projects", []);
    }
    if (!await db.exists("/versions")) {
        await db.push("/versions", []);
    }
}

setupDatabase();

export default db;
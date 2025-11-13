import fs from 'fs';
import path from 'path';

const dbPath = path.join(path.dirname(new URL(import.meta.url).pathname), 'config.json');

let inMemoryDb = {};

export function loadConfigs() {
    if (fs.existsSync(dbPath)) {
        const data = fs.readFileSync(dbPath, 'utf8');
        inMemoryDb = JSON.parse(data);
    } else {
        inMemoryDb = {};
        saveConfigs();
    }
}

export function saveConfigs() {
    fs.writeFileSync(dbPath, JSON.stringify(inMemoryDb, null, 2));
}

export function getConfig(key) {
    return inMemoryDb[key];
}

export function setConfig(key, value) {
    if (key in inMemoryDb) {
        inMemoryDb[key] = value;
    } else {
        throw new Error('Config key not found');
    }
}

export function getAllConfigs() {
    return inMemoryDb;
}
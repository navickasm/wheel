import fs from 'fs';
import path from 'path';

const dbPath = path.join(path.dirname(new URL(import.meta.url).pathname), 'db.json');

let inMemoryDb = [];

export function loadDatabase() {
    if (fs.existsSync(dbPath)) {
        const data = fs.readFileSync(dbPath, 'utf8');
        inMemoryDb = JSON.parse(data);
    } else {
        inMemoryDb = [];
        saveData();
    }
}

export function saveData() {
    fs.writeFileSync(dbPath, JSON.stringify(inMemoryDb, null, 2));
}

export function teamExists(teamId) {
    return inMemoryDb.some(team => team.teamId === teamId);
}

export function addTeam(teamId, teamMembers) {
    inMemoryDb.push({ teamId, teamMembers });
}

export function getTeam(teamId) {
    return inMemoryDb.find(team => team.teamId === teamId);
}

export function getAllTeams() {
    return inMemoryDb;
}

export function saveTeam(team) {
    const index = inMemoryDb.findIndex(t => t.teamId === team.teamId);
    if (index !== -1) {
        inMemoryDb[index] = team;
    } else {
        inMemoryDb.push(team);
    }
}

export function deleteTeam(teamId) {
    const index = inMemoryDb.findIndex(team => team.teamId === teamId);
    if (index !== -1) {
        inMemoryDb.splice(index, 1);
        return true;
    }
}
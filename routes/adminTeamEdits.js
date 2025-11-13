require('dotenv').config();

const express = require('express');
const router = express.Router();

const { generateToken, isValidToken } = require('../utils/auth');
const {getAllConfigs, setConfig} = require("../db/config");
const {getAllTeams} = require("../db/database");

router.get('/toggleReady', isValidToken, function(req, res) {
    const { teamId, state } = req.query;

    if (!teamId) {
        return res.status(400).send('Missing teamId query parameter');
    }

    const teams = getAllTeams();
    const team = teams.find(t => t.teamId === teamId);

    if (!team) {
        return res.status(404).send('Team not found');
    }

    if (state !== undefined) {
        team.ready = state === 'true';
    } else {
        team.ready = !team.ready;
    }

    res.status(200).json({ message: 'Team ready state updated', teamId: team.teamId, ready: team.ready });
});

module.exports = router;

require('dotenv').config();

const express = require('express');
const router = express.Router();

const { generateToken, isValidToken, validateToken} = require('../utils/auth');
const {getAllConfigs, setConfig} = require("../db/config");
const {getAllTeams} = require("../db/database");

router.get('/', function(req, res, next) {
    const token = req.query.token;

    console.log("Token validation: " + validateToken(token));

    if (!token || !validateToken(token)) {
        return res.redirect('/admin/login');
    }
    res.render('admin');
});

router.get('/login', function(req, res) {
    res.render('adminLogin');
});

router.post('/login', function(req, res) {
    const { password } = req.body;

    console.log('ADMIN_PASSWORD:', process.env.ADMIN_PASSWORD);
    console.log('ENTERED:', password);

    if (password === process.env.ADMIN_PASSWORD) {
        const token = generateToken();
        res.json({ token });
    } else {
        res.status(401).json({ message: 'Invalid password' });
    }
});

router.get('/teams', isValidToken, function(req, res) {
    const teams = getAllTeams();
    res.json(teams);
});

router.get('/config', isValidToken, function(req, res) {
    let configData = getAllConfigs();
    res.json(configData);
});

router.post('/config', isValidToken, function(req, res) {
    const newConfigs = req.body;
    for (const [key, value] of Object.entries(newConfigs)) {
        setConfig(key, value);
    }

    return res.status(204).json({ message: 'Configurations updated successfully' });
});

module.exports = router;

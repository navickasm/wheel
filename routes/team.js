const express = require('express');
const {teamExists, getTeam, saveData, saveTeam} = require("../db/database");
const {getConfig} = require("../db/config");
const router = express.Router();

router.get('/:teamId', function(req, res, next) {
    let numSegmentsFromConfig = getConfig('numberOfWheelSegments');

    if (teamExists(req.params.teamId)) {
        res.render('team', { team: getTeam(req.params.teamId), numSegments: numSegmentsFromConfig });
    } else {
        res.status(404).send(`Team ${req.params.teamId} not found.`);
    }
});

/**
 * Returns an array of completed segments and whether the team is ready for the next segment.
 */
router.get('/:teamId/getStatus', function(req, res) {
    const team = getTeam(req.params.teamId);
    if (team) {
        res.json({ challengesCompleted: team.challengesCompleted, challengesPending: team.challengesPending, ready: team.ready });
    } else {
        res.status(404).send(`Team ${req.params.teamId} not found.`);
    }
});

router.post('/:teamId/readyUp', function(req, res, next) {
    const team = getTeam(req.params.teamId);
    if (team) {
        team.ready = true;
        saveTeam(team);
        res.json({ message: `Team ${req.params.teamId} is now ready.` });
    } else {
        res.status(404).send(`Team ${req.params.teamId} not found.`);
    }
});

router.get('/:teamId/getNext', function(req, res) {
    const team = getTeam(req.params.teamId);
    if (team) {
        if (team.upNext && team.upNext.length > 0) {
            const selectedTask = team.upNext.shift();
            team.challengesCompleted.push(selectedTask);
            team.challengesPending = team.challengesPending.filter(task => task !== selectedTask);
            team.ready = false;

            saveTeam(team);


            console.log("PATH 1: " + selectedTask);

            res.json({ winner: selectedTask });
        } else if (team.challengesPending.length > 0) {
            const randomIndex = Math.floor(Math.random() * team.challengesPending.length);
            const selectedTask = team.challengesPending.splice(randomIndex, 1)[0];
            team.challengesCompleted.push(selectedTask);
            team.ready = false;

            saveTeam(team);

            console.log("PATH 2: " + selectedTask);

            res.json({ winner: selectedTask });
        } else {
            res.status(404).send(`No pending tasks for team ${req.params.teamId}.`);
        }
    } else {
        res.status(404).send(`Team ${req.params.teamId} not found.`);
    }
});

module.exports = router;

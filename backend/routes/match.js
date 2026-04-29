const express = require('express');
const auth = require('../middleware/auth');
const { getActorRecommendations } = require('../controllers/matchController');

const router = express.Router();

router.get('/actor/recommendations', auth, getActorRecommendations);

module.exports = router;

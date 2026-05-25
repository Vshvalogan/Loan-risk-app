const express = require('express');
const router = express.Router();
const {
  getProviders, addProvider, activateProvider, deleteProvider,
  getPrompts, addPrompt, activatePrompt, updatePrompt
} = require('../controllers/settingsController');

router.get('/providers', getProviders);
router.post('/providers', addProvider);
router.put('/providers/:id/activate', activateProvider);
router.delete('/providers/:id', deleteProvider);

router.get('/prompts', getPrompts);
router.post('/prompts', addPrompt);
router.put('/prompts/:id/activate', activatePrompt);
router.put('/prompts/:id', updatePrompt);

module.exports = router;
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const CharacterController_1 = require("../controllers/CharacterController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken); // All character routes require authentication
router.post('/create', CharacterController_1.CharacterController.createCharacter);
router.get('/', CharacterController_1.CharacterController.getCharacters);
router.get('/:id', CharacterController_1.CharacterController.getCharacter);
exports.default = router;

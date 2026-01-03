"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIController = void 0;
const CharacterController_1 = require("./CharacterController");
// For now, regeneration is handled in CharacterController
// This can be expanded for other AI operations
class AIController {
    static async regenerateStory(req, res) {
        return CharacterController_1.CharacterController.regenerateStory(req, res);
    }
}
exports.AIController = AIController;

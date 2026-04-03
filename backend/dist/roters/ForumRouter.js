"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getForumRouter = void 0;
const express_1 = __importDefault(require("express"));
const ForumService_1 = require("../domain/ForumService");
const userMiddleware_1 = require("../middlewares/userMiddleware");
const InputValidationMiddleware_1 = require("../middlewares/InputValidationMiddleware");
const express_validator_1 = require("express-validator");
const getForumRouter = () => {
    const router = express_1.default.Router();
    router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const posts = yield ForumService_1.ForumService.getPosts();
        res.send(posts);
    }));
    router.post('/', userMiddleware_1.inputUserMiddleware, [
        (0, express_validator_1.body)('title').notEmpty().withMessage('title is required'),
        (0, express_validator_1.body)('content').notEmpty().withMessage('content is required')
    ], InputValidationMiddleware_1.inputValidationMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const user = req.user;
        if (!user) {
            res.status(401).send('Unauthorized');
            return;
        }
        const createdPost = yield ForumService_1.ForumService.createPost(user.id, req.body.title, req.body.content);
        if (!createdPost) {
            res.status(400).send('Post already exists');
            return;
        }
        res.status(201).send('Post created');
    }));
    return router;
};
exports.getForumRouter = getForumRouter;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jsonBodyMiddleware = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const UsersRouter_1 = require("./roters/UsersRouter");
const auth_1 = require("./roters/auth");
const ForumRouter_1 = require("./roters/ForumRouter");
const cors_1 = __importDefault(require("cors"));
exports.app = (0, express_1.default)();
exports.app.use((0, cors_1.default)({
    origin: 'http://localhost:5173',
    credentials: true,
})); // если используешь куки или авторизацию
exports.jsonBodyMiddleware = express_1.default.json();
exports.app.use(exports.jsonBodyMiddleware);
exports.app.use(express_1.default.urlencoded({ extended: true }));
exports.app.get('/', (req, res) => {
    res.send('Hello World!');
});
exports.app.use('/api/users', (0, UsersRouter_1.getUsersRouter)());
exports.app.use('/api/users', (0, auth_1.getAuthRouter)());
exports.app.use('/api/forum', (0, ForumRouter_1.getForumRouter)());
const port = Number(process.env.PORT) || 3000;
exports.app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

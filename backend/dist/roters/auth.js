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
exports.getAuthRouter = void 0;
const express_1 = __importDefault(require("express"));
const express_validator_1 = require("express-validator");
const UserService_1 = require("../domain/UserService");
const jwtService_1 = require("../application/jwtService");
const getAuthRouter = () => {
    const router = express_1.default.Router();
    router.post('/login', [
        (0, express_validator_1.body)('login').notEmpty().withMessage('login is required'),
        (0, express_validator_1.body)('password').notEmpty().withMessage('Password is required')
    ], (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            res.status(400).json({ errors: errors.array() });
            return;
        }
        const loginOrName = req.body.login;
        const check = yield UserService_1.UsersService.checkPassword(loginOrName, req.body.password);
        if (check) {
            const token = yield jwtService_1.jwtService.generateToken(check);
            res.status(201).send({ token: token });
        }
        else {
            res.status(400).send('Wrong login or password');
        }
    }));
    return router;
};
exports.getAuthRouter = getAuthRouter;

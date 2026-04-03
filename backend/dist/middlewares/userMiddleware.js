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
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputUserMiddleware = void 0;
const jwtService_1 = require("../application/jwtService");
const UserService_1 = require("../domain/UserService");
const inputUserMiddleware = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    if (!req.headers.authorization) {
        res.status(401).send('Unauthorized');
        return;
    }
    const token = req.headers.authorization.split(' ')[1];
    try {
        const userId = yield jwtService_1.jwtService.verifyToken(token); // Верификация токена
        if (userId) {
            req.user = yield UserService_1.UsersService.getUserById(userId); // Получаем пользователя по ID
            next();
            return; // Переходим к следующему middleware или обработчику
        }
    }
    catch (error) {
        // Если ошибка при верификации токена
        res.status(401).send('Unauthorized');
        return;
    }
    res.status(401).send('Unauthorized');
    // Если нет userId, отправляем ответ Unauthorized
    return;
});
exports.inputUserMiddleware = inputUserMiddleware;

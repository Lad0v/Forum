import {Request, Response, NextFunction} from "express";
import {jwtService} from "../application/jwtService";
import {UsersService} from "../domain/UserService";



export const inputUserMiddleware = async (req:Request, res:Response, next:NextFunction) => {
    if (!req.headers.authorization){
        res.status(401).send('Unauthorized');
        return
    }
    const token = req.headers.authorization.split(' ')[1];
    try {
        const userId = await jwtService.verifyToken(token); // Верификация токена
        if (userId) {
            req.user = await UsersService.getUserById(userId); // Получаем пользователя по ID
            next();
            return // Переходим к следующему middleware или обработчику
        }
    } catch (error) {
        // Если ошибка при верификации токена
        res.status(401).send('Unauthorized');
        return
    }
    res.status(401).send('Unauthorized');
    // Если нет userId, отправляем ответ Unauthorized
    return
};




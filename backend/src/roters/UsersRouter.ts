import express, {Request, Response, NextFunction} from "express";
import {UsersService} from "../domain/UserService";
import {jwtService} from "../application/jwtService";
import {body, validationResult} from "express-validator";


export const getUsersRouter = () => {
    const router = express.Router();

    router.post('/reg', [
        body('username').notEmpty().withMessage('Username is required'),
        body('login').notEmpty().withMessage('Login is required'),
        body('password').notEmpty().withMessage('Password is required'),
    ], async (req: Request, res:Response) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400).json({ errors: errors.array() })
            return;
        }
        const CreatedUser = await UsersService.createUser(req.body.username, req.body.login, req.body.password);

        if(!CreatedUser) res.status(400).send('User already exists');
        else{
            const token = await jwtService.generateToken(CreatedUser);
            res.status(201).send({token:token});
        }

    })




    return router;
}





import express, {Request, Response} from "express";
import {body, validationResult} from "express-validator";
import {UsersService} from "../domain/UserService";
import {jwtService} from "../application/jwtService";


export const getAuthRouter = () => {
    const router = express.Router();

    router.post('/login', [
        body('login').notEmpty().withMessage('login is required'),
        body('password').notEmpty().withMessage('Password is required')
    ], async (req:Request, res:Response):Promise<any> => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            res.status(400).json({ errors:errors.array()})
            return
        }
        const loginOrName = req.body.login
        const check = await UsersService.checkPassword(loginOrName, req.body.password);

        if(check){
            const token = await jwtService.generateToken(check);
            res.status(201).send({token:token});
        }else{
            res.status(400).send('Wrong login or password');
        }
    })




    return router;
}






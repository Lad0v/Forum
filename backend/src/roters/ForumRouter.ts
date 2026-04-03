import express, {Request, Response} from 'express';
import {ForumService} from "../domain/ForumService";
import {inputUserMiddleware} from "../middlewares/userMiddleware";
import {inputValidationMiddleware} from "../middlewares/InputValidationMiddleware";
import {body} from "express-validator";





export const getForumRouter = () => {
    const router = express.Router();

    router.get('/', async (req, res) => {
        const posts = await ForumService.getPosts();
        res.send(posts);
    })

    router.post('/',inputUserMiddleware,[
        body('title').notEmpty().withMessage('title is required'),
        body('content').notEmpty().withMessage('content is required')
    ], inputValidationMiddleware, async (req:Request, res: Response) => {
        const user = req.user;
        if (!user){
            res.status(401).send('Unauthorized');
            return;
        }
        const createdPost = await ForumService.createPost(user.id, req.body.title, req.body.content);
        if (!createdPost){
            res.status(400).send('Post already exists');
            return;
        }
        res.status(201).send('Post created');
    })

    return router;
}










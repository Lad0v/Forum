import express from 'express';
import {getUsersRouter} from "./roters/UsersRouter";
import {getAuthRouter} from "./roters/auth";
import {inputUserMiddleware} from "./middlewares/userMiddleware";
import {inputValidationMiddleware} from "./middlewares/InputValidationMiddleware";
import {getForumRouter} from "./roters/ForumRouter";
import cors from 'cors';



export const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true, }));// если используешь куки или авторизацию
export const jsonBodyMiddleware = express.json();

app.use(jsonBodyMiddleware);
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/api/users', getUsersRouter());

app.use('/api/users', getAuthRouter())

app.use('/api/forum', getForumRouter());

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

import {connectDB} from "../application/db-connect";

export type UserType = {
    id: number,
    username: string,
    login: string,
    password: string,
    salt: string,
}

export const UsersRepository = {
    async getUserByLoginOrName(loginOrName: string):Promise<UserType> {
        const db = await connectDB();
        const query = 'Select * from users where login = ? or username = ?';
        const [rows] = await db.execute(query, [loginOrName, loginOrName]);
        db.end();
        return (rows as UserType[])[0];
    },
    async getUserById(id: number):Promise<UserType> {
        const db = await connectDB();
        const query = 'Select * from users where id = ?';

        const [rows] = await db.execute(query, [id]);
        db.end()
        return (rows as UserType[])[0];
    },
    async createUser(name: string, login: string, password: string, salt: string):Promise<boolean> {
        const db = await connectDB();
        const query = 'INSERT INTO users (username, login, password, salt) VALUES (?,?,?,?)';
        const [rows] = await db.execute(query, [name, login, password, salt]);

        db.end();

        return (rows as {affectedRows:number} ).affectedRows > 0;
    },
}
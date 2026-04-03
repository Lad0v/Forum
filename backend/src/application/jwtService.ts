import jwt from 'jsonwebtoken';
import {UserType} from "../repositories/UsersRepository";


const SECRET = process.env.JWT_SECRET || 'Secret';





export const jwtService = {
    async generateToken(user:UserType) {
        return await jwt.sign({userId: user.id}, SECRET, {expiresIn: '1h'});
    },

    async verifyToken(token:string) {
        try {
            const user = await jwt.verify(token, SECRET) as { userId: number };
            return user.userId;
        }
        catch (e) {
            return null;
        }
    }
}









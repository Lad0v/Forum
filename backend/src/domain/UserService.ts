import bcrypt from 'bcrypt';
import {UsersRepository, UserType} from "../repositories/UsersRepository";


export const UsersService = {
    async createUser(username: string, login: string, password: string):Promise<UserType | undefined> {
        const salt = await bcrypt.genSalt(10);
        const hash = await this.generateHash(password, salt);

        const user = await UsersRepository.createUser(username, login, hash, salt);

        if(user){
            return await UsersRepository.getUserByLoginOrName(login);
        }else{
            return undefined;
        }
    },
    async generateHash(password: string, salt: string):Promise<string> {
        const hash = await bcrypt.hash(password, salt);
        return hash;
    },
    async checkPassword(loginOrName:string, password: string):Promise<UserType | false> {
        const user = await UsersRepository.getUserByLoginOrName(loginOrName);

        if(!user) return false;
        const hash = await this.generateHash(password, user.salt);
        if (hash != user.password) return false;
        return user;
    },
    async getUserByLoginOrName(login: string, name:string):Promise<UserType> {
        return await UsersRepository.getUserByLoginOrName(login? login : name);
    },
    async getUserById(id: number):Promise<UserType> {
        return await UsersRepository.getUserById(id);
    }

}






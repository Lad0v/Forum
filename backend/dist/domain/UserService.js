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
exports.UsersService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const UsersRepository_1 = require("../repositories/UsersRepository");
exports.UsersService = {
    createUser(username, login, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const salt = yield bcrypt_1.default.genSalt(10);
            const hash = yield this.generateHash(password, salt);
            const user = yield UsersRepository_1.UsersRepository.createUser(username, login, hash, salt);
            if (user) {
                return yield UsersRepository_1.UsersRepository.getUserByLoginOrName(login);
            }
            else {
                return undefined;
            }
        });
    },
    generateHash(password, salt) {
        return __awaiter(this, void 0, void 0, function* () {
            const hash = yield bcrypt_1.default.hash(password, salt);
            return hash;
        });
    },
    checkPassword(loginOrName, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield UsersRepository_1.UsersRepository.getUserByLoginOrName(loginOrName);
            if (!user)
                return false;
            const hash = yield this.generateHash(password, user.salt);
            if (hash != user.password)
                return false;
            return user;
        });
    },
    getUserByLoginOrName(login, name) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield UsersRepository_1.UsersRepository.getUserByLoginOrName(login ? login : name);
        });
    },
    getUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield UsersRepository_1.UsersRepository.getUserById(id);
        });
    }
};

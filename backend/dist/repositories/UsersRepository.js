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
exports.UsersRepository = void 0;
const db_connect_1 = require("../application/db-connect");
exports.UsersRepository = {
    getUserByLoginOrName(loginOrName) {
        return __awaiter(this, void 0, void 0, function* () {
            const db = yield (0, db_connect_1.connectDB)();
            const query = 'Select * from users where login = ? or username = ?';
            const [rows] = yield db.execute(query, [loginOrName, loginOrName]);
            db.end();
            return rows[0];
        });
    },
    getUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const db = yield (0, db_connect_1.connectDB)();
            const query = 'Select * from users where id = ?';
            const [rows] = yield db.execute(query, [id]);
            db.end();
            return rows[0];
        });
    },
    createUser(name, login, password, salt) {
        return __awaiter(this, void 0, void 0, function* () {
            const db = yield (0, db_connect_1.connectDB)();
            const query = 'INSERT INTO users (username, login, password, salt) VALUES (?,?,?,?)';
            const [rows] = yield db.execute(query, [name, login, password, salt]);
            db.end();
            return rows.affectedRows > 0;
        });
    },
};

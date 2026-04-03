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
exports.ForumRepository = void 0;
const db_connect_1 = require("../application/db-connect");
exports.ForumRepository = {
    getPosts() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const db = yield (0, db_connect_1.connectDB)();
                const query = 'SELECT * FROM commentForum1;';
                // Выполнение запроса
                const [rows] = yield db.execute(query);
                db.end();
                // Проверка, что данные пришли валидные
                if (!Array.isArray(rows) || rows.length === 0) {
                    throw new Error('No posts found or invalid data');
                }
                // Преобразование данных в тип post[]
                return rows;
            }
            catch (error) {
                console.error('Error fetching posts:', error);
                throw new Error('An error occurred while fetching posts.');
            }
        });
    },
    createPost(userId, title, content, time, date) {
        return __awaiter(this, void 0, void 0, function* () {
            const db = yield (0, db_connect_1.connectDB)();
            const query = 'INSERT INTO commentForum1 (id_user, title, content, time_post, date_post) VALUES (?,?,?,?,?)';
            const [rows] = yield db.execute(query, [userId, title, content, time, date]);
            db.end();
            return rows.affectedRows > 0;
        });
    },
    getPostById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const db = yield (0, db_connect_1.connectDB)();
            const query = 'Select * from posts where id = ?';
            const [rows] = yield db.execute(query, [id]);
            db.end();
            return rows[0];
        });
    }
};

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
exports.ForumService = void 0;
const ForumRepository_1 = require("../repositories/ForumRepository");
const UserService_1 = require("./UserService");
exports.ForumService = {
    getPosts() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Получаем все посты
                const posts = yield ForumRepository_1.ForumRepository.getPosts();
                // Получаем данные о пользователях для каждого поста
                const user_posts = yield Promise.all(posts.map((post) => __awaiter(this, void 0, void 0, function* () {
                    try {
                        // Получаем пользователя по ID
                        const user = yield UserService_1.UsersService.getUserById(post.id_user);
                        // Возвращаем пост с пользователем
                        return {
                            id: post.id,
                            user: user.username, // Присваиваем данные о пользователе
                            title: post.title,
                            content: post.content,
                            timeCreated: post.time_post,
                            dateCreated: post.date_post,
                        };
                    }
                    catch (userError) {
                        console.error(`Error fetching user with ID ${post.id_user}:`, userError);
                        return {
                            id: post.id,
                            user: post.id_user, // Если ошибка при получении пользователя, ставим null
                            title: post.title,
                            content: post.content,
                            timeCreated: post.time_post,
                            dateCreated: post.date_post,
                        };
                    }
                })));
                return user_posts;
            }
            catch (error) {
                console.error('Error fetching posts:', error);
                throw new Error('An error occurred while fetching posts');
            }
        });
    },
    getPostById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield ForumRepository_1.ForumRepository.getPostById(id);
        });
    },
    createPost(userId, title, content) {
        return __awaiter(this, void 0, void 0, function* () {
            const now = new Date();
            // Получаем дату в формате 'YYYY-MM-DD'
            const date = now.toISOString().split('T')[0];
            // Получаем время в формате 'HH:MM:SS'
            const time = now.toTimeString().split(' ')[0];
            return yield ForumRepository_1.ForumRepository.createPost(userId, title, content, time, date);
        });
    }
};

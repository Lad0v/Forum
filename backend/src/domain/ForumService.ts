import {ForumRepository} from "../repositories/ForumRepository";
import {UsersService} from "./UserService";


export const ForumService = {
    async getPosts() {
        try {
            // Получаем все посты
            const posts = await ForumRepository.getPosts();

            // Получаем данные о пользователях для каждого поста
            const user_posts = await Promise.all(
                posts.map(async (post) => {
                    try {
                        // Получаем пользователя по ID
                        const user = await UsersService.getUserById(post.id_user);

                        // Возвращаем пост с пользователем
                        return {
                            id: post.id,
                            user: user.username, // Присваиваем данные о пользователе
                            title: post.title,
                            content: post.content,
                            timeCreated: post.time_post,
                            dateCreated: post.date_post,
                        };
                    } catch (userError) {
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
                })
            );

            return user_posts;
        } catch (error) {
            console.error('Error fetching posts:', error);
            throw new Error('An error occurred while fetching posts');
        }
    },
    async getPostById(id: number) {
        return await ForumRepository.getPostById(id);
    },
    async createPost(userId:number, title:string, content: string): Promise<boolean> {
        const now = new Date();

        // Получаем дату в формате 'YYYY-MM-DD'
        const date = now.toISOString().split('T')[0];

        // Получаем время в формате 'HH:MM:SS'
        const time = now.toTimeString().split(' ')[0];
        return await ForumRepository.createPost(userId, title, content, time, date);
    }

}

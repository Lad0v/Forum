import {connectDB} from "../application/db-connect";

export type post = {
    id: number;
    id_user: number;
    title: string;
    content: string;
    time_post: string;
    date_post: string;
};



export const ForumRepository = {
    async getPosts(): Promise<post[]> {
        try {
            const db = await connectDB();
            const query = 'SELECT * FROM commentForum1;';

            // Выполнение запроса
            const [rows] = await db.execute(query);
            db.end();

            // Проверка, что данные пришли валидные
            if (!Array.isArray(rows) || rows.length === 0) {
                throw new Error('No posts found or invalid data');
            }

            // Преобразование данных в тип post[]
            return rows as post[];
        } catch (error) {
            console.error('Error fetching posts:', error);
            throw new Error('An error occurred while fetching posts.');
        }
    },
    async createPost(userId:number, title:string, content: string, time:string, date:string): Promise<boolean> {
        const db = await connectDB();
        const query = 'INSERT INTO commentForum1 (id_user, title, content, time_post, date_post) VALUES (?,?,?,?,?)';
        const [rows] = await db.execute(query, [userId, title, content, time, date]);
        db.end();
        return (rows as {affectedRows:number} ).affectedRows > 0;
    },
    async getPostById(id: number): Promise<post> {
        const db = await connectDB();
        const query = 'Select * from posts where id = ?';
        const [rows] = await db.execute(query, [id]);
        db.end();
        return (rows as post[])[0];
    }
};
import mysql from 'mysql2/promise';


const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'ForumBackend'
};


export async function connectDB() {
    try{
        return await mysql.createConnection(dbConfig);
    } catch (e) {
        console.log("Error in connecting to database");
        console.log(e);
        process.exit(1);
    }
}





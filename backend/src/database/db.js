import mysql from 'mysql2'

export const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "lansamisio",
    database: "prova",
    port: 3306
})
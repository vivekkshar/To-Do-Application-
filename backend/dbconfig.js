import { MongoClient } from "mongodb"

const url ="mongodb+srv://vivek450n:Vivek123@cluster.svflm67.mongodb.net/?retryWrites=true&w=majority&appName=Cluster"
const dbname ="todo-project2"
export const collectionname ="todo2"
const client = new MongoClient(url)
export const connection = async() => {
    const connect = await client.connect();
    const db = connect.db(dbname)
    return db;
    
}
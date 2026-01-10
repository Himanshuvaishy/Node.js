// const { MongoClient } = require('mongodb');
import { MongoClient } from "mongodb";

console.log(MongoClient);

const client = new MongoClient("mongodb://localhost:27017/");
//console.log(client)

await client.connect();

//const db= client.db();
const admin = client.db().admin();
console.log(await admin.listDatabases());
// console.log(db.namespace);
// const collections = await db.listCollections().toArray()
// console.log(collections);

// const collection = db.collection("fruits");
// console.log(collection);



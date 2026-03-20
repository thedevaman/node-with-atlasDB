import { MongoClient } from "mongodb";

const url = "mongodb+srv://amandb:testpassword@cluster0.icrbxpe.mongodb.net/?appName=Cluster0";
const database = "school";
const collection = "student";
const client = new MongoClient(url);
client.connect().then(()=>{
    console.log("connected")
})


async function dbConnection (){
  const db= client.db(database)
  const collectResult = db.collection(collection)
  const result = await collectResult.find().toArray();
  console.log(result)
}


dbConnection()
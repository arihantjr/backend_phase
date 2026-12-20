require("dotenv").config({ path: __dirname + "/.env" });

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const { MongoClient } = require("mongodb");

// Connection URL comes from .env — never hard-code it here
const url = process.env.MONGODB_URI;

const client = new MongoClient(url);

// Database Name
const dbName = "sample_mflix";

async function main() {
  try {
    // Connect to MongoDB server
    await client.connect();
    console.log("Connected successfully to server");

    // Select database + collection (must match Compass)
    const db = client.db("sample_mflix");
    const collection = db.collection("coderarmy");

    // Insert one new document
    const inserted = await collection.insertOne({
      name: "Rahul",
      age: 22,
      address: "Mumbai",
    });
    console.log("Inserted new document with _id:", inserted.insertedId);

    // Read back everything to confirm
    const all = await collection.find({}).toArray();
    console.log("All documents:", all);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}

main();


const { MongoClient } = require('mongodb');

// Connection URL and Database Name
const username = encodeURIComponent('adarsh.2226it1023@kiet.edu'); // Encode special characters in username
const password = encodeURIComponent('1028'); // Encode password if it has special characters
const url = `mongodb+srv://${username}:${password}@cluster0.mongodb.net/exampleDB?retryWrites=true&w=majority`;

const dbName = 'exampleDB';
const client = new MongoClient(url);

async function run() {
  try {
    // Connect to the MongoDB server
    await client.connect();
    console.log('Connected successfully to MongoDB server');

    // Access the database
    const db = client.db(dbName);

    // Access the collection
    const collection = db.collection('exampleCollection');

    // Document to insert
    const doc = {
      name: 'John Doe',
      age: 30,
      email: 'john.doe@example.com',
      hobbies: ['reading', 'coding', 'traveling'],
      createdAt: new Date(),
    };

    // Insert the document
    const result = await collection.insertOne(doc);
    console.log('Document inserted successfully:', result.insertedId);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    // Close the connection
    await client.close();
    console.log('Connection closed');
  }
}

// Execute the function
run();

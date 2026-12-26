// Experiment 07: MongoDB Database and Collection Setup (mongosh script)

// 1. Switch to (or create) the studentDB database
use("studentDB");

// 2. Create the students collection
db.createCollection("students");

// 3. Insert an initial document so MongoDB persists the database
db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE",
});

// 4. Verify databases, collections, and stored documents
printjson(db.adminCommand({ listDatabases: 1 }));
printjson(db.getCollectionNames());
printjson(db.students.find().toArray());
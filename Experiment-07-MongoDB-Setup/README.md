# Experiment 07: MongoDB Database and Collection Setup

## Aim
To install or access MongoDB (locally or via MongoDB Atlas), create a database named `studentDB`, create a collection named `students`, insert an initial document, and verify the database and collection using `mongosh`.

## Steps to Run
1. Start the local MongoDB service and run `mongosh` (or connect to your MongoDB Atlas cluster via `mongosh "<connection-string>"`).
2. Execute the following commands in `mongosh`:
   ```javascript
   use studentDB
   db.createCollection("students")
   db.students.insertOne({ rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" })
   show dbs
   show collections
   db.students.find()
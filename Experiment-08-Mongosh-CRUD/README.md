# Experiment 08: MongoDB CRUD Operations Using `mongosh`

## Aim
To perform Create, Read, Update, and Delete (CRUD) operations on `studentDB.students` using `mongosh`: inserting five student documents, querying students older than 20 with `$gt`, updating a student's age with `$set`, and deleting one student record.

## Steps to Run
1. Connect to MongoDB using `mongosh` and switch to `studentDB`:
   ```javascript
   use studentDB
// Experiment 08: MongoDB CRUD Operations Using mongosh

use("studentDB");

// Clear existing documents for a clean run
db.students.deleteMany({});

// 1. Create: Insert five student documents
printjson(
  db.students.insertMany([
    { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
    { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
    { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
    { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
    { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
  ])
);

// 2. Read: Display all students
print("--- All Students ---");
printjson(db.students.find().toArray());

// 3. Read with comparison operator: Students older than 20
print("--- Students Older Than 20 ---");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 4. Update: Change CSE102's age using $set and verify
print("--- Update CSE102 Age ---");
printjson(db.students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } }));
printjson(db.students.findOne({ rollNo: "CSE102" }));

// 5. Delete: Verify filter, delete CSE101, and display remaining records
print("--- Delete CSE101 ---");
printjson(db.students.findOne({ rollNo: "CSE101" }));
printjson(db.students.deleteOne({ rollNo: "CSE101" }));

print("--- Remaining Students ---");
printjson(db.students.find().toArray());
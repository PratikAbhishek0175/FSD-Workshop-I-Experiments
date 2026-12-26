import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import { ruruHTML } from "ruru/server";

const app = express();
const PORT = 4000;

// Sample student records
const students = [
  { id: "1", name: "Pratik", age: 20, branch: "CSE" },
  { id: "2", name: "Abhishek", age: 20, branch: "ECE" },
];

// GraphQL schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student]
    student(id: ID!): Student
  }
`);

// Resolver functions
const root = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
};

// GraphQL HTTP handler
app.all(
  "/graphql",
  createHandler({
    schema,
    rootValue: root,
  })
);

// Serve the GraphiQL playground at the root URL
app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
  console.log(`GraphiQL IDE running at http://localhost:${PORT}/`);
});
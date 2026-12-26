const http = require("http");

const PORT = 3000;

// In-memory student records (reset when server restarts)
let students = [{ id: 1, name: "ABHI", age: 20 }];

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) {
        return reject(new Error("Request body is empty"));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON format"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method } = req;
  const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;

  // GET /students -> Return all students
  if (method === "GET" && pathname === "/students") {
    return sendJSON(res, 200, students);
  }

  // POST /students -> Create a new student
  if (method === "POST" && pathname === "/students") {
    try {
      const data = await parseBody(req);
      if (
        typeof data.name !== "string" ||
        !data.name.trim() ||
        typeof data.age !== "number" ||
        data.age <= 0
      ) {
        return sendJSON(res, 400, {
          error: "Valid name (string) and age (positive number) are required",
        });
      }

      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age,
      };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // Match /students/:id for PUT and DELETE
  const idMatch = pathname.match(/^\/students\/([^/]+)$/);
  if (idMatch) {
    const id = Number(idMatch[1]);
    if (Number.isNaN(id)) {
      return sendJSON(res, 400, { error: "Invalid student ID" });
    }

    const index = students.findIndex((s) => s.id === id);

    // PUT /students/:id -> Update an existing student
    if (method === "PUT") {
      if (index === -1) {
        return sendJSON(res, 404, { error: "Student not found" });
      }
      try {
        const data = await parseBody(req);
        if (
          (data.name !== undefined &&
            (typeof data.name !== "string" || !data.name.trim())) ||
          (data.age !== undefined &&
            (typeof data.age !== "number" || data.age <= 0)) ||
          (data.name === undefined && data.age === undefined)
        ) {
          return sendJSON(res, 400, { error: "Invalid student update data" });
        }

        if (data.name !== undefined) students[index].name = data.name.trim();
        if (data.age !== undefined) students[index].age = data.age;

        return sendJSON(res, 200, students[index]);
      } catch (err) {
        return sendJSON(res, 400, { error: err.message });
      }
    }

    // DELETE /students/:id -> Delete a student
    if (method === "DELETE") {
      if (index === -1) {
        return sendJSON(res, 404, { error: "Student not found" });
      }
      students.splice(index, 1);
      return sendJSON(res, 200, { message: "Student deleted" });
    }
  }

  // Unrecognized route
  return sendJSON(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
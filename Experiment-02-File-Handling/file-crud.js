const fs = require("fs/promises");

const fileName = "notes.txt";

async function runFileCRUD() {
  try {
    // 1. Create & Write
    await fs.writeFile(fileName, "FSD Workshop-I\n", "utf-8");
    console.log("File created.");

    // 2. Read original content
    const originalContent = await fs.readFile(fileName, "utf-8");
    console.log("Original content:");
    console.log(originalContent.trim());

    // 3. Update (Append)
    await fs.appendFile(
      fileName,
      "Learning Node.js file system module.\n",
      "utf-8"
    );

    // 4. Read updated content
    const updatedContent = await fs.readFile(fileName, "utf-8");
    console.log("Updated content:");
    console.log(updatedContent.trim());

    // 5. Delete
    await fs.unlink(fileName);
    console.log("File deleted.");
  } catch (err) {
    console.error("File operation error:", err.message);
  }
}

runFileCRUD();
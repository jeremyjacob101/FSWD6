import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createConnection } from "mysql2";

dotenv.config({ path: ".env.example" });
dotenv.config({ path: ".env", override: true });

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

function runSqlFile(fileName: string) {
  const connection = createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "helloworld",
    multipleStatements: true,
  });

  return new Promise((resolve, reject) => {
    connection.connect((connectError) => {
      if (connectError) {
        reject(connectError);
        return;
      }

      const sql = readFileSync(
        join(process.cwd(), "database", fileName),
        "utf8",
      );

      connection.query(sql, (queryError, result) => {
        connection.end();

        if (queryError) {
          reject(queryError);
          return;
        }

        resolve(result);
      });
    });
  });
}

app.post("/database/create", async (_request, response) => {
  try {
    await runSqlFile("schema.sql");
    response.json({ message: "Database and tables are ready." });
  } catch (error) {
    response.status(500).json({
      message: "Could not create database.",
      error,
    });
  }
});

app.post("/database/seed", async (_request, response) => {
  try {
    await runSqlFile("seed.sql");
    response.json({
      message: "Sample users, passwords, todos, posts, and comments added.",
    });
  } catch (error) {
    response.status(500).json({
      message: "Could not seed database.",
      error,
    });
  }
});

app.delete("/database/delete", async (_request, response) => {
  try {
    await runSqlFile("drop.sql");
    response.json({ message: "Database was deleted." });
  } catch (error) {
    response.status(500).json({
      message: "Could not delete database.",
      error,
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

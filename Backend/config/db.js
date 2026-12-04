import pg from "pg";

// keep dates as "2026-12-05" text
pg.types.setTypeParser(1082, (value) => value);

const isLocal = (process.env.DATABASE_URL || "").includes("localhost");

const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

export default db;
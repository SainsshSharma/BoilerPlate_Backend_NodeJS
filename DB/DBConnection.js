import { Pool } from "pg";
import { config as dotenvConfig } from "dotenv";
import logger from "../Utils/Logger.js";

dotenvConfig();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 5432,
  ssl: {
    rejectUnauthorized: false,
  },
  options: `-c search_path=${process.env.DB_SCHEMA}`,
});

function DBConnect() {
  return new Promise(async (resolve, reject) => {
    try {
      const client = await pool.connect();
      resolve(client);
    } catch (e) {
      console.error("DB Error ", e);
      reject(e);
    }
  });
}

class Databse {
  constructor(pool) {
    this.pool = pool;
  }

  async intialize() {
    await this.runQuery(`SET search_path TO ${process.env.DB_SCHEMA}`);
    logger.info("DB initalized");
  }

  async runQuery(sql, parameter = []) {
    try {
      const data = await this.pool.query(sql, parameter);
      return data.rows;
    } catch (err) {
      logger.error("Error in SQL Pool ", err);
      throw err;
    }
  }
}

const DB = new Databse(pool);

export { DBConnect, pool, DB };

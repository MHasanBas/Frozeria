import { Pool } from 'pg';

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
});

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),
  get: async (text: string, params?: any[]) => {
    const result = await pool.query(text, params);
    return result.rows[0];
  },
  all: async (text: string, params?: any[]) => {
    const result = await pool.query(text, params);
    return result.rows;
  },
  run: async (text: string, params?: any[]) => {
    return pool.query(text, params);
  },
};
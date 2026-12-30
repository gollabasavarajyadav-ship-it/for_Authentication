import pool from '../db/db.js';
 
const db = pool;
 
const BankDetailsModel = {
  getById: async (id) => {
    const query = "SELECT * FROM bank_details WHERE id = $1";
    const result = await pool.query(query, [id]);
 
    if (!result || result.rows.length === 0) {
      return null;
    }
 
    const formattedRows = result.rows.map((row) => ({
      ...row,
      created_at: row.created_at ? row.created_at.toISOString() : null,
      updated_at: row.updated_at ? row.updated_at.toISOString() : null,
    }));
 
    return formattedRows[0];
  },
  getByAccountNumber: async (accountNumber) => {
    const query = "SELECT * FROM bank_details WHERE account_number = $1";
    const result = await pool.query(query, [accountNumber]);
 
    if (!result || result.rows.length === 0) {
      return null;
    }
    const formattedRows = result.rows.map((row) => ({
      ...row,
      created_at: row.created_at ? row.created_at.toISOString() : null,
      updated_at: row.updated_at ? row.updated_at.toISOString() : null,
    }));
    return formattedRows[0];
  },
 
   getBybpId: async (bpId) => {
    const query = "SELECT * FROM bank_details WHERE bp_id = $1";
    const result = await pool.query(query, [bpId]);
 
    if (!result || result.rows.length === 0) {
      return null;
    }
 
    const formattedRows = result.rows.map((row) => ({
      ...row,
      created_at: row.created_at ? row.created_at.toISOString() : null,
      updated_at: row.updated_at ? row.updated_at.toISOString() : null,
    }));
 
    return formattedRows[0];
  },
  createBPBankDetails: async (data) => {
    const finalData = { ...data };
    const fields = Object.keys(finalData);
    const values = Object.values(finalData).map((value) =>
      typeof value === "object" && value !== null
        ? JSON.stringify(value)
        : value,
    );
 
    const query = `
      INSERT INTO bank_details (${fields.join(", ")})
      VALUES (${fields.map((_, i) => `$${i + 1}`).join(", ")})
      RETURNING *;
    `;
 
    const result = await pool.query(query, values);
 
    return result.rows[0];
  },
 
  update: async (id, updates) => {
 
    const query1 = "SELECT * FROM bank_details WHERE id = $1";
    const resultbankdetails = await pool.query(query1, [id]);
    const bankdetails = resultbankdetails.rows[0];
    const finalUpdates = { ...updates };
 
    const fields = Object.keys(finalUpdates).map(
      (key, i) => `${key} = $${i + 1}`,
    );
    const values = Object.values(finalUpdates).map((value) =>
      typeof value === "object" && value !== null
        ? JSON.stringify(value)
        : value,
    );
 
    values.push(id);
 
    const query = `
      UPDATE bank_details
      SET ${fields.join(", ")}
      WHERE id = $${values.length}
      RETURNING *;
    `;
 
    const result = await pool.query(query, values);
 
    if (!result || result.rows.length === 0) {
      return null;
    }
 
    return result.rows[0];
  }
};
 
export default BankDetailsModel;
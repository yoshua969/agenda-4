const { Pool } = require("pg")

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
})

async function getConnection() {
  try {
    const client = await pool.connect()
    console.log("✅ Conectado a la base de datos PostgreSQL")
    return client
  } catch (err) {
    console.error("❌ Error conectando a la base de datos PostgreSQL:", err)
    throw err
  }
}

module.exports = { getConnection }

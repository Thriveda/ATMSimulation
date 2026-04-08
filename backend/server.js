import cors from 'cors'
import express from 'express'
import { open } from 'sqlite'
import sqlite3 from 'sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

const dbPath = path.join(__dirname, 'transactions.db')
app.use(express.json())
app.use(cors()) // Add CORS to avoid issues with frontend

try {
    const db = await open({
        filename: dbPath,
        driver: sqlite3.Database,
    })
    
    // Create table if not exists
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT,
            phone_number TEXT,
            account_number TEXT,
            amount INTEGER
        )
    `)

    // Insert dummy user if table is empty
    const userExists = await db.get(`SELECT * FROM users LIMIT 1`)
    if (!userExists) {
        await db.run(`
            INSERT INTO users (username, phone_number, account_number, amount) 
            VALUES ('John Doe', '123-456-7890', '987654321', 5000)
        `)
        console.log("Dummy user created: John Doe, Acc: 987654321, Balance: 5000")
    }

    // Endpoint: Get user details and balance
    app.get('/api/account', async (req, res) => {
        const user = await db.get(`SELECT * FROM users LIMIT 1`)
        if (user) {
            res.json(user)
        } else {
            res.status(404).json({ error: "User not found" })
        }
    })

    // Endpoint: Withdraw
    app.post('/api/withdraw', async (req, res) => {
        const { amountToWithdraw } = req.body

        if (!amountToWithdraw || amountToWithdraw <= 0) {
            return res.status(400).json({ error: "Invalid amount" })
        }

        const user = await db.get(`SELECT * FROM users LIMIT 1`)
        if (!user) return res.status(404).json({ error: "User not found" })

        if (parseInt(amountToWithdraw) > user.amount) {
            return res.status(400).json({ error: "Amount cannot be withdrawn. Insufficient balance." })
        }

        const newBalance = user.amount - parseInt(amountToWithdraw)
        await db.run(`UPDATE users SET amount = ? WHERE id = ?`, [newBalance, user.id])

        res.json({ message: "Amount withdrawn successfully", newBalance })
    })

    app.listen(3000, () => {
        console.log('Server Started on port 3000')
    })
} catch (err) {
    console.log('Error: ', err)
    process.exit(1)
}
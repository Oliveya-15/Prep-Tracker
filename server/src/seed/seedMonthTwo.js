import 'dotenv/config'
import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { connectDB } from '../config/db.js'
import TrackerDay from '../models/TrackerDay.js'
import { dsaDaysM2 } from './monthTwoContent.js'
import mongoose from 'mongoose'

// Adds DSA Month 2 (28 days) to your database. Safe to run: it never touches Month 1, Aptitude,
// your progress or your notes, and it refuses to run twice.
async function run() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not set. Check your server/.env file first.')
    process.exit(1)
  }

  await connectDB(process.env.MONGO_URI)

  const existing = await TrackerDay.countDocuments({ trackerType: 'dsa', month: 2 })
  if (existing > 0) {
    console.log(`[seed:month2] DSA Month 2 already exists (${existing} days found) — nothing changed.`)
    await mongoose.disconnect()
    return
  }

  const docs = dsaDaysM2.map((d) => ({
    trackerType: 'dsa',
    month: 2,
    week: d.week,
    dayNumber: d.n,
    title: d.title,
    concept: d.concept,
    tasks: d.tasks,
  }))
  await TrackerDay.insertMany(docs)
  console.log(`[seed:month2] Inserted ${docs.length} DSA days for Month 2. Refresh the DSA page and click "M2".`)

  await mongoose.disconnect()
}

run().catch((err) => {
  console.error('[seed:month2] Failed:', err)
  process.exit(1)
})

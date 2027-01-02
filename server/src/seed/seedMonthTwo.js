import 'dotenv/config'
import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { connectDB } from '../config/db.js'
import TrackerDay from '../models/TrackerDay.js'
import { dsaDaysM2 } from './monthTwoContent.js'
import mongoose from 'mongoose'

// Puts the DSA Month 2 plan (28 days) into your database.
//  - Day not there yet  -> it is created.
//  - Day 1-4 already there -> left exactly as they are (you already followed them).
//  - Day 5-28 already there -> title / key ideas / tasks are REPLACED with the gentler plan.
// It never touches Month 1, Aptitude, your notes or your ticks. (Ticks are stored by task position, so if you had already
// ticked tasks on a Month 2 day, re-check that day after running this.) Safe to run more than once.
async function run() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not set. Check your server/.env file first.')
    process.exit(1)
  }
  await connectDB(process.env.MONGO_URI)

  // Days 1-4 are the ones you already followed: they are only created if missing, NEVER overwritten.
  // Days 5-28 (the gentler mix) are created or replaced.
  const KEEP_UP_TO = 4
  const ops = dsaDaysM2.map((d) => {
    const fields = { week: d.week, title: d.title, concept: d.concept, tasks: d.tasks }
    return {
      updateOne: {
        filter: { trackerType: 'dsa', month: 2, dayNumber: d.n },
        update: d.n <= KEEP_UP_TO ? { $setOnInsert: fields } : { $set: fields },
        upsert: true,
      },
    }
  })
  const res = await TrackerDay.bulkWrite(ops)
  console.log(`[seed:month2] Month 2 ready: ${res.upsertedCount} days created, ${res.modifiedCount} days updated.`)
  const total = await TrackerDay.countDocuments({ trackerType: 'dsa', month: 2 })
  console.log(`[seed:month2] Month 2 now has ${total} days. Refresh the DSA page and click "M2".`)
  await mongoose.disconnect()
}

run().catch((err) => {
  console.error('[seed:month2] Failed:', err)
  process.exit(1)
})

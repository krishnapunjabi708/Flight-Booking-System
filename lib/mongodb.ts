import { MongoClient, type Db } from "mongodb"

const uri =
  "mongodb+srv://krishnapunjabi708:Krishna708%40@krishnadatabase.370tmgd.mongodb.net/"
let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  try {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
    })

    await client.connect()
    const db = client.db("KrishnaDatabase")

    cachedClient = client
    cachedDb = db

    console.log("[v0] Connected to MongoDB")
    return { client, db }
  } catch (error) {
    console.error("[v0] MongoDB connection failed:", error)
    throw error
  }
}

export async function disconnectFromDatabase() {
  if (cachedClient) {
    await cachedClient.close()
    cachedClient = null
    cachedDb = null
  }
}

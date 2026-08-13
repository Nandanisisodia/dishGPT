import mongoose from "mongoose";
import dns from "node:dns";

// Some ISPs (common on Indian networks like Jio/Airtel, or certain routers)
// block or fail to resolve DNS SRV records, which mongodb+srv:// connection
// strings depend on. Forcing Node's resolver to use Google's public DNS
// fixes this without needing to change any Windows network settings.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      family: 4, // force IPv4 — mixed IPv4/IPv6 routing is a common cause of
      // mid-connection TLS errors like "SSL alert number 80" on some
      // networks/antivirus setups
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

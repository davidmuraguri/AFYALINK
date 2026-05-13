const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// API route
app.get("/api", (req, res) => {
  res.json({ message: "API is running..." });
});

// MongoDB Connection with better options + SRV fallback
const connectDB = async () => {
  const opts = {
    serverSelectionTimeoutMS: 10000, // Timeout after 10 seconds
    socketTimeoutMS: 45000, // Close sockets after 45 seconds
    family: 4, // Use IPv4
  };

  const tryConnect = async (uri) => {
    if (!uri) throw new Error('No MongoDB URI provided');
    await mongoose.connect(uri, opts);
  };

  try {
    await tryConnect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ DB error:", err.message);

    // If SRV DNS lookup failed, try TCP fallback if provided
    if (/(querySrv ENOTFOUND|ENOTFOUND|ENODATA)/i.test(err.message) && process.env.MONGODB_URI_TCP) {
      console.log("→ SRV DNS lookup failed. Trying TCP fallback from MONGODB_URI_TCP");
      try {
        await tryConnect(process.env.MONGODB_URI_TCP);
        console.log("✅ MongoDB connected using TCP fallback (MONGODB_URI_TCP)");
        return;
      } catch (err2) {
        console.error("❌ TCP fallback failed:", err2.message);
      }
    }

    console.log("\n💡 Troubleshooting tips:");
    console.log("1. Confirm MONGODB_URI in your .env (copy from Atlas Connect dialog).");
    console.log("2. If using mongodb+srv:// and DNS fails, get the non-SRV connection string from Atlas and set MONGODB_URI_TCP.");
    console.log("3. Whitelist your IP in Atlas Network Access or allow 0.0.0.0/0 for testing.");
    throw err;
  }
};

// Serve React build
app.use(express.static(path.join(__dirname, "build")));

// Catch-all route for React
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// Server
const PORT = process.env.PORT || 5000;

// Start application only after DB connection
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Exiting due to DB connection failure');
    process.exit(1);
  }
})();
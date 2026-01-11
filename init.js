require("dotenv").config();
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

// 🔗 MongoDB Atlas URL from .env
const MONGO_URL = process.env.MONGO_URI;

async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB Atlas connected 🔥");

    const allchats = [
      {
        from: "rahul",
        to: "grace",
        msg: "i love u",
        created: new Date()
      },
      {
        from: "rahul",
        to: "mounica",
        msg: "i love u",
        created: new Date()
      },
      {
        from: "rahul",
        to: "hasna",
        msg: "i love u",
        created: new Date()
      },
      {
        from: "rahul",
        to: "spandana",
        msg: "i love u",
        created: new Date()
      }
    ];

    await Chat.insertMany(allchats);
    console.log("Chats inserted successfully ✅");

  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
}

main();

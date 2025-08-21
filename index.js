const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()
app.use(express.json())
app.use(express.static("dist"))
app.use(cors({ origin: "http://localhost:5173/admin", credentials: true }))
app.use("/api/admin", require("./routes/admin.routes"))


mongoose.connect(process.env.MONGO_URL)
mongoose.connection.once("open", () => {
    console.log("Db connected");
    app.listen(process.env.PORT, console.log("server running")
    )

})





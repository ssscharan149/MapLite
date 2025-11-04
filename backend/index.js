const express = require("express")
const cors = require("cors")
const router = require("./routes/routes.home")
const app = express()
app.use(cors())
app.use("/api",router)
app.listen(5000, () => {
  console.log("server started on port 5000")
})
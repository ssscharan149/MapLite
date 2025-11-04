const express = require('express')
const app = express()
const {HomeController} = require("../controllers/controllers.home")

const router = express.Router()
router.use(express.json())
router.get("/",HomeController)

module.exports = router

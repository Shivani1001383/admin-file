
const { createAdmin, getAdmin, updateAdmin, deleteAdmin } = require("../Contollers/admin.controller")

const router = require("express").Router()
router
    .post("/create", createAdmin)
    .get("/", getAdmin)
    .put("/modify/:id", updateAdmin)
    .delete("/remove/:id", deleteAdmin)
module.exports = router
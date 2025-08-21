const Admin = require("../models/Admin");
const cloud = require("../utils/claudinary");
const path = require("path");
const upload = require("../utils/upload")

const createAdmin = (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            console.log(err);
            return res.status(400).json({ message: "unable to upload" })

        }
        console.log(req.body);
        console.log(req.file);
        const { secure_url } = await cloud.uploader.upload(req.file.path)
        await Admin.create({ ...req.body, profile: secure_url })

        res.json({ message: "admin create success" })

    })
}
const getAdmin = async (req, res) => {
    const result = await Admin.find()
    res.json({ message: "admin fetch success", result })
}
const updateAdmin = (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            console.log(err);
            return res.status(400).json({ message: "unable to update image" })

        }
        const { id } = req.params
        if (req.file) {
            const result = await Admin.findById(id)
            await cloud.uploader.destroy(path.basename(result.profile).split(".")[0])
            const { secure_url } = await cloud.uploader.upload(req.file.path)
            await Admin.findByIdAndUpdate(id, { ...req.body, profile: secure_url })

        } else {
            await Admin.findByIdAndUpdate(id, req.body)
        }
        res.json({ message: "admin update success" })
    })
}


const deleteAdmin = async (req, res) => {
    const { id } = req.params
    const result = await Admin.findById(id)
    await cloud.uploader.destroy(path.basename(result.profile).split(".")[0])
    await Admin.findByIdAndDelete(id)

    res.json({ message: "admin delete success" })
}
module.exports = { createAdmin, getAdmin, deleteAdmin, updateAdmin }













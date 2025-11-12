import express from "express"
import fs from "fs"

const router = express.Router()


router.get("/", (req, res) => {
    res.render("index.njk", {
        title: "Gatcha Adventures",
        message: "Remix of Tristan & Isolde: Gatcha Edition"
    })
})

router.get("/:id", (req, res) => {
    const id = req.params.id
    console.log(id)
    // res.render ... 
})

export default router
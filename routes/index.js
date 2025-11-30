import express from "express"
const router = express.Router()


router.get("/", (req, res) => {
    res.render("index.njk", {
        title: "Gatcha Adventures",
        message: "Remix of Tristan & Isolde: Gatcha Edition"
    })
})

router.get("/about", (req, res) => {
    res.render("about.njk", {
        image: "/img/tristan&isolde.jpg",
        title: "About us",
        messageInt: "|| This Is A School Project ||",
        message: "This is a remix game inspired by Tristan & Isolde. It reimagines the classic opera characters as conscious SSR units trapped inside a mobile Gacha game. Instead of a magic potion, their love is a glitch in the system—a shared memory of the real world that the \"Player\" is trying to optimize.", // Add more info
        message2: "- currently only one ending available -"
    })
})

export default router
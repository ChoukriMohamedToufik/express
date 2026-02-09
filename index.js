const express = require("express")
const app = express()
const PORT = 5000
const working=require("./middlewares/WorkingHour")

app.set("view engine", "pug")

app.use(express.static("public"))
app.use(working)

app.get('/', (req, res) => {
    res.render("Home.pug")
})

app.get('/contact', (req, res) => {
    res.render("contact.pug")
})

app.get('/service', (req, res) => {
    res.render("service.pug")
})

app.use((req,res)=>{
 
    res.status(404).send("Not found")

})

app.listen(PORT, () => console.log("server is running"))
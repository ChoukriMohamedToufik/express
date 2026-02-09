function working(req,res,next) {
    const date=new Date()
    const hour=date.getHours()
    const day=date.getDay()
    if (day==6 || day==0 || hour<9 || hour>17) {
        return res.status(503).send("access denied")
    }
    next()
}

module.exports=working
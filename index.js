const express = require('express')
const app = express()
const PORT = 3005
const db = require('./models')
const bookmarkRouter = require ("./routes/bookmark");
const categoryRouter = require ("./routes/category");
const userRouter = require ("./routes/user");

app.use(express.json());

app.use("/api/bookmark" , bookmarkRouter);
app.use("/api/category" , categoryRouter);
app.use("api/user" , userRouter);

db. sequelize.sync().then(() => {
    app.listen(PORT,
        () => console.log( 'Server Running at http://localhost:${PORT}' )
    )
})
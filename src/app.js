const express = require('express');

const studentRoutes = require('./routes/studentRoutes');

// const authRoutes = require("./routes/auth.routes")
// const postRoutes = require("./routes/post.routes")
// const cookieParser = require("cookie-parser")



const app = express();
app.use(express.json());

app.use('/api/v1/student', studentRoutes);

// app.use(cookieParser());


// app.use("/api/auth", authRoutes)
// app.use("/api/posts", postRoutes)




module.exports = app;
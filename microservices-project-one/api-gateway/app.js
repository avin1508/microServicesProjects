const express = require('express');
const app = express();
const { PORT } = require('./config');

const authRoutes = require("./routes/auth.routes");
const postRoutes = require("./routes/post.routes");


app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
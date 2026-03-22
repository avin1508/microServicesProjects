const express = require('express');
const app = express();
const { PORT } = require('./config');

const authRoutes = require("./routes/auth.routes");


app.use('/api/auth', authRoutes);

app.use(express.json());

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
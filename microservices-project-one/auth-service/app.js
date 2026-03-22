const express = require('express');
require('dotenv').config();
const connectDataBase = require('./config/db');

const authRoutes = require('./Routes/auth.routes');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/api/auth", authRoutes);

const startServer = async () => {
    try {
        await connectDataBase();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

startServer();
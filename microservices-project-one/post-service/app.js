const express = require('express');
require('dotenv').config();
const connectDataBase = require('./config/db');

const postRoutes = require('./routes/postRouter')

const app = express();

app.use(express.json())

app.use('/', postRoutes);


const port = process.env.PORT 


const startServer = async () => {
    try {
        await connectDataBase();

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });

    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

startServer();
const mongoose = require('mongoose');

const connectDataBase = async () => {
    const DB_URL = `mongodb+srv://${process.env.DB_USERNAME}:${encodeURIComponent(process.env.DB_PASSWORD)}@${process.env.DB_CLUSTER_URL}/${process.env.DB_NAME}?retryWrites=true&w=majority`;
    
    try {
        await mongoose.connect(DB_URL);
        console.log(`Database connected successfully ${process.env.DB_NAME}`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

module.exports = connectDataBase;
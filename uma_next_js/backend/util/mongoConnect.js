const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        if (mongoose.connections[0].readyState) {
            console.log("Database connected..", process.env.MONGOURI);
        }
        await mongoose.connect(process.env.MONGOURI, {
            useUnifiedTopology: true,
            useNewUrlParser: true,
            family: 4,
        });
        if (mongoose.connections[0].readyState) {
            console.log("Database connected..", process.env.MONGOURI);
        }
    } catch (e) {
        console.log("Error connecting MongoDB", e);
    }
};
module.exports = connectDB;

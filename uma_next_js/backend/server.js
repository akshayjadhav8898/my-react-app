const app = require("./src/app");
const dotenv = require("dotenv");
const connectDB = require("./util/mongoConnect");

dotenv.config({ path: "./.env" });
const PORT = process.env.PORT || 3000;

// MONGO CONNECT
connectDB()
    .then(() => {
        console.log("DB Connected.. ");
        app.listen(PORT, () => {
            console.log("App is listening at ", PORT);
        });
    })
    .catch((e) => {
        console.log("APP IS NOT RUNNING", e);
    });

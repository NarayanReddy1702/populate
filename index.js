import app from "./app.js";
import DBConnection from "./db/db.js";


const port = process.env.PORT;
DBConnection()
app.listen(port,()=>{
    console.log(`App is runing on port ${port}`);
})
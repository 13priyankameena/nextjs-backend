import express from 'express';
import ConnectDB from './db/ConnectDB.js';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/routes.js';


const app = express();

dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGODB_URL;

ConnectDB(MONGOURL);

app.use(cors());
app.use(express.json({limit: '200mb'}));
app.use(express.urlencoded({ limit: '200mb', extended: true }));

app.use('/',routes);

app.listen(PORT,()=>{
    console.log(`SERVER is running on PORT ${PORT}`);
})

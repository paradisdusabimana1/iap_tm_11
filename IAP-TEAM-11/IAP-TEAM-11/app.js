import express from 'express';
import authRoute from './routes/authRoute.js';

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // 🔥 add this

app.use('/', authRoute);

app.listen(port, () => {
    console.log("server running !!!");
});
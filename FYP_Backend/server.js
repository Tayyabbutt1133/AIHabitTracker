import express from "express";
import { configDotenv } from "dotenv";
import userRouter from './routes/user.route.js'
import habitRouter from './routes/habit.route.js'
import progressRouter from './routes/progress.route.js'
import rewardRouter from './routes/reward.route.js'
import notificationRouter from './routes/notification.route.js'
import cors from 'cors'



configDotenv()

const app = express();
app.use(express.json());
app.use(cors())


app.listen(process.env.PORT, () => {
    console.log(`App is running on PORT ${process.env.PORT}`)
})

app.get('/', (req, res) => {
    return res.send("Express server is running on PORT 3000")
})


app.use('/api', userRouter);
app.use('/api', habitRouter);
app.use("/api", progressRouter);
app.use('/api', rewardRouter);
app.use('/api', notificationRouter);

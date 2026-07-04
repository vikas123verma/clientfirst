import express from "express"

const app = express();

app.use(express.json());

app.get('/',(req,res) => {
    res.send("Client First APIs")
})

export default app;

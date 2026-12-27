import express from 'express'
import postsRouter from './routes/postsRouter.js'

//Setup server
const app = express()
const port = process.env.APP_PORT || 3000; //fallback if app_port is undefined

//Setup middlewares
app.use(express.json())

//Routes
app.get('/', (req, res) => {
    res.send('This is the MARVEL homepage')
})

app.use('/posts', postsRouter)

//Server listening
app.listen(port, () => console.log(`Server started on http://localhost:${port}`))
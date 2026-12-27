import express from 'express'

const router = express.Router()

//Base path /posts

//CRUD C(create) R(read) U(update) D(delete/destroy)


//INDEX - posts list (read)
router.get('/', (req, res) => {
    res.send('posts list')
})

//SHOW - resource details (read)
router.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    res.send(`Post details with ID ${id}`)
})

//STORE - element creation (create)
router.post('/', (req, res) => {
    const body = req.body
    res.send('New post creation')
})

//UPDATE - element changes (update)
router.patch('/:id', (req, res) => {
    const id = Number(req.params.id)
    res.send(`Update post with id ${id}`)
})

//DESTROY - element deletion (delete/destroy)
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    res.send(`Deletion of post ${id}`)
})

export default router
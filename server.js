const express = require('express')
const app = express()
app.use(express.json())

app.get('/course/', (req, res) => {
    res.send({ message: "CIS 131 - Exam 4" })
})

app.get('/GET/pets', (req, res) => {
    const pets = [
        { id: 1, type: "dog", name: "Diesel" },
        { id: 2, type: "cat", name: "Milo" },
        { id: 3, type: "bird", name: "Sky" }
    ];
    res.send(pets)
})

const port = 3000
app.listen(port, () => {
    console.log(`running on http://localhost:${port}`)
})

app.get('/GET/pets/:id', (req, res) => {
    const pets = [
        { id: 1, type: "dog", name: "Diesel" },
        { id: 2, type: "cat", name: "Milo" },
        { id: 3, type: "bird", name: "Sky" }
    ];
    res.send(pets)
})

app.get('/GET/pets/search', (req, res) => {
    const pets = [
        { id: 1, type: "dog", name: "Diesel" },
        { id: 2, type: "cat", name: "Milo" },
        { id: 3, type: "bird", name: "Sky" }
    ];
    res.send(pets)
})
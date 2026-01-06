const express = require('express')
const app = express() 
const port = 5000
const path = require('path')

const basePath = path.join(__dirname, 'templates')

const routesMatematica = require('./routes/matematica.js')
const routesUtilitarios = require('./routes/utilitarios.js')
const routesVisual = require('./routes/visual.js')

app.use(express.static('public'))

app.use('/withmath', routesMatematica)
app.use('/tools', routesUtilitarios)
app.use('/look', routesVisual)

app.get('/', (req, res) => {
    res.sendFile(`${basePath}/index.html`)
})

app.use((req,res)=> {
    res.status(404).sendFile(`${basePath}/404.html`)
})

app.listen(port, () => {
    console.log(`Fabio Tools rodando em http://localhost:${port}`)
})
const express = require('express')
const router = express.Router()
const path = require('path')

const basePath = path.join(__dirname, '../templates') 

router.get('/idade-genero', (req, res) => {
    res.sendFile(`${basePath}/idade-genero.html`)
})

router.get('/sinaleiro', (req, res) => {
    res.sendFile(`${basePath}/sinaleiro.html`)
})

router.get('/hora', (req, res) => {
    res.sendFile(`${basePath}/hora.html`)

})

module.exports = router 
const express = require('express')
const router = express.Router()
const path = require('path')

const basePath = path.join(__dirname, '../templates') 

router.get('/imc', (req, res) => {
    res.sendFile(`${basePath}/imc.html`)
})

router.get('/multas', (req, res) => {
    res.sendFile(`${basePath}/multas.html`)
})

router.get('/media', (req, res) => {
    res.sendFile(`${basePath}/media.html`)
})

module.exports = router 
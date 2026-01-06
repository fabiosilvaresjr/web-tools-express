const express = require('express')
const router = express.Router()
const path = require('path')

const basePath = path.join(__dirname, '../templates') 

// Rotas de Matemática
router.get('/tabuada', (req, res) => {
    res.sendFile(`${basePath}/tabuada.html`)
})

router.get('/somador', (req, res) => {
    res.sendFile(`${basePath}/somador.html`)
})

router.get('/analisador', (req, res) => {
    res.sendFile(`${basePath}/analisador.html`)
})

router.get('/contador', (req, res) => 
   {
    res.sendFile(`${basePath}/contador.html`)
   })

module.exports = router 
const express = require('express')
const app = express() // Corrigido de app() para express()
const port = 3000
const path = require('path')

const basePath = path.join(__dirname, 'templates')

// Middleware para arquivos estáticos (ativar quando tiver a pasta public)
// app.use(express.static('public'))

app.get('/', (req, res) => {
    res.sendFile(`${basePath}/index.html`)
})

// --- Seção de utilitários ---
app.get('/imc', (req, res) => res.sendFile(`${basePath}/imc.html`))
app.get('/multas', (req, res) => res.sendFile(`${basePath}/multas.html`))
app.get('/media', (req, res) => res.sendFile(`${basePath}/media.html`))

// --- Seção de matemática ---
app.get('/tabuada', (req, res) => res.sendFile(`${basePath}/tabuada.html`))
app.get('/somador', (req, res) => res.sendFile(`${basePath}/somador.html`))
app.get('/analisador', (req, res) => res.sendFile(`${basePath}/analisador.html`))
app.get('/contador', (req, res) => res.sendFile(`${basePath}/contador.html`))

// --- Seção visual interativa ---
app.get('/idade-genero', (req, res) => {
    res.sendFile(`${basePath}/idade.genero.html`)
})

app.get('/sinaleiro', (req, res) => {
    res.sendFile(`${basePath}/sinaleiro.html`)
})

app.get('/hora', (req, res) => {
    // Configurar o CSS/Imagens
    res.send('<h1>⏰ Em breve: Hora do Dia</h1><p>Aguardando configuração de arquivos estáticos.</p><a href="/">Voltar</a>')
})

app.listen(port, () => {
    console.log(`Fabio Tools rodando em http://localhost:${port}`)
})
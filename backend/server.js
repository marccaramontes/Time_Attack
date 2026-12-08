import { createServer } from 'node:http'
import { Server } from 'socket.io'

const port = Number(process.env.PORT || 3000)
const classificacio = []

const httpServer = createServer((request, response) => {
  response.setHeader('Content-Type', 'application/json; charset=utf-8')

  if (new URL(request.url, 'http://localhost').pathname === '/health') {
    response.writeHead(200)
    response.end(JSON.stringify({ ok: true, resultats: classificacio.length }))
    return
  }

  response.writeHead(404)
  response.end(JSON.stringify({ error: 'Ruta no trobada' }))
})

const io = new Server(httpServer, {
  cors: { origin: '*' },
})

io.on('connection', (socket) => {
  socket.emit('classificacio', classificacio)

  socket.on('resultat', (dades) => {
    if (
      typeof dades?.nom !== 'string' ||
      !dades.nom.trim() ||
      !Number.isFinite(dades.errorTotal) ||
      dades.errorTotal < 0
    ) {
      return
    }

    classificacio.push({
      nom: dades.nom.trim().slice(0, 40),
      errorTotal: dades.errorTotal,
    })

    io.emit('classificacio', classificacio)
  })
})

httpServer.listen(port, '0.0.0.0', () => {
  console.log(`TIME ATTACK backend en http://localhost:${port}`)
})

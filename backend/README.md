# Backend de Time Attack

Servidor Node.js independiente del frontend. Recibe resultados por Socket.IO y
envía la clasificación actual a todos los navegadores conectados.

## Probar localmente

```sh
npm install
PORT=40415 npm start
```

En Windows PowerShell, configura el puerto así:

```powershell
$env:PORT = "40415"
npm start
```

Comprueba el endpoint de salud en `http://localhost:40415/health`.

## Ejecutar en Labs

Sube `server.js`, `package.json` y `package-lock.json` manteniendo la estructura
del directorio. En la carpeta del backend:

```sh
npm ci
screen -S timeattack-backend
PORT=40415 npm start
```

Para dejar el proceso en segundo plano, pulsa `Ctrl+A` y después `D`.
La clasificación se guarda en memoria y se reinicia al detener el servidor.

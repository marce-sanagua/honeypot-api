# Honeypot API

API forense con rate limiting y blacklist usando Redis y SQLite.

## Instalación
npm install

## Uso
node app.js

## Endpoints
POST /api/data        → recibe datos (protegido por rate limiting)
GET  /admin/logs      → dashboard forense
GET  /debug           → JSON crudo de incidentes
GET  /reset           → limpia Redis

## Seguridad
- Rate limiting: 5 peticiones cada 10 segundos
- Blacklist: ban de 1 hora después de 3 strikes
- Detección de XSS y SQL injection




POST normal (guardar dato)

Invoke-RestMethod -Uri "http://localhost:4000/api/data" `
-Method POST `
-ContentType "application/json" `
-Body '{"content":"hola mundo"}'



curl http://localhost:4000/admin/count

(Invoke-RestMethod http://localhost:4000/admin/count)



POST ataque (honeypot XSS)  powershell

Invoke-RestMethod -Uri "http://localhost:4000/api/data" `
-Method POST `
-ContentType "application/json" `
-Body '{"content":"<script>alert(1)</script>"}'



RATE LIMIT (ataque de carga)  powershell
1..10 | ForEach-Object {
  Invoke-RestMethod -Uri "http://localhost:4000/api/data" `
  -Method POST `
  -ContentType "application/json" `
  -Body (@{ content = "test $_" } | ConvertTo-Json)
}



http://localhost:4000/admin/logs


reseteado  curl http://localhost:4000/reset   (bash)

Invoke-RestMethod http://localhost:4000/reset


http://localhost:4000/debug

node clear.js     (limpia la base de datos) 

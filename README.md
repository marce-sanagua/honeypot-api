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
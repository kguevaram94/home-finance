# Despliegue en UGREEN DXP2800 + Tailscale

Estado: guía operativa MVP (PR-T5). Acceso privado vía Tailscale; la app publica sesiones con Argon2id (ADR-0005).

## Requisitos

- NAS UGREEN DXP2800 con Docker / Docker Compose
- Tailscale instalado en el NAS (o máquina que hospede los contenedores)
- Dominio MagicDNS o IP Tailscale para alcanzar el puerto de la app

## 1. Clonar y preparar variables

```bash
git clone https://github.com/kguevaram94/home-finance.git
cd home-finance
cp .env.example .env
```

Editar `.env` (nunca commitear valores reales):

| Variable | Descripción |
|----------|-------------|
| `POSTGRES_PASSWORD` | Contraseña fuerte para PostgreSQL |
| `DATABASE_URL` | `postgresql://homefinance:<password>@postgres:5432/homefinance` dentro de Compose |
| `OWNER_KEVIN_EMAIL` | Email de Kevin en despliegue |
| `OWNER_BEATRIZ_EMAIL` | Email de Beatriz |
| `SESSION_SECRET` | Secreto largo aleatorio para sesiones (añadir si se rota en futuras versiones) |
| `DOCUMENTS_DIR` | `/data/documents` (volumen persistente) |

## 2. Publicar solo en red privada

En `docker-compose.yml`, enlazar el servicio `app` a la interfaz Tailscale o localhost del NAS, por ejemplo:

```yaml
ports:
  - "100.64.0.1:3000:3000"   # sustituir por la IP Tailscale del NAS
```

No exponer el puerto `5432` de PostgreSQL fuera de la red Docker interna.

## 3. Arrancar

```bash
docker compose build
docker compose up -d
docker compose exec app npx prisma db seed
docker compose exec app npm run auth:set-password -- KEVIN '<contraseña-segura>'
docker compose exec app npm run auth:set-password -- BEATRIZ '<contraseña-segura>'
```

## 4. Configuración runtime (datos reales)

Después del primer acceso con Tailscale:

1. **Saldo inicial bancario** — asiento de apertura según `Q-24` (no hardcodeado en repo).
2. **Perfil CSV** — ajustar columnas tras el primer export real del banco (`Q-05`).
3. **Hipoteca** — cuota mensual, día de pago y primera cuota en la UI/API de hipoteca (`Q-09`, `Q-28`).
4. **Conceptos de capital iniciales** — flujo Q-02: evidencia, doble aprobación y `POSTED` (p. ej. T-41) para los 9 conceptos sembrados; no se contabilizan automáticamente.

## 5. Copia de seguridad diaria (Q-18)

Objetivos: RPO 24 h, RTO 2 h.

En el NAS (cron del host o tarea programada):

```cron
0 3 * * * cd /ruta/home-finance && DOCUMENTS_DIR=/data/backups/../documents BACKUP_ROOT=/data/backups DATABASE_URL='postgresql://...' ./scripts/backup-daily.sh
```

Prueba en seco:

```bash
chmod +x scripts/backup-daily.sh
./scripts/backup-daily.sh --dry-run
```

Restauración (resumen):

1. Detener `app`.
2. Restaurar `postgres.dump.gz` con `pg_restore` sobre una base vacía.
3. Extraer `documents.tar.gz` en el volumen de documentos.
4. Verificar `manifest.sha256`.
5. Arrancar `app` y comprobar login + panel.

## 6. Verificación MVP

- Inicio de sesión Kevin / Beatriz
- Importación CSV con detección de duplicados
- Clasificación (`owner_transfer_in`, gastos conjuntos)
- Vista de liquidación de gastos (Q-21) separada de G en `/dashboard`
- Subida y descarga de documentos con checksum en `/documents`
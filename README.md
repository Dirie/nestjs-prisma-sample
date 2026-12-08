# NestJS + Prisma + PostgreSQL Sample

A minimal multi-tenant REST API with `Tenant`, `User`, and `Order` models.

## Setup

```bash
npm install
cp .env.example .env
docker compose up -d
npm run prisma:migrate
npm run start:dev
```

The API runs at `http://localhost:3000`.

## Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/tenants` | Create a tenant |
| GET | `/tenants` | List tenants |
| GET | `/tenants/:id` | Get a tenant with users and orders |
| DELETE | `/tenants/:id` | Delete a tenant |
| POST | `/users` | Create a user |
| GET | `/users?tenantId=...` | List users, optionally by tenant |
| GET | `/users/:id` | Get a user |
| DELETE | `/users/:id` | Delete a user |
| POST | `/orders` | Create an order |
| GET | `/orders?tenantId=...` | List orders, optionally by tenant |
| GET | `/orders/:id` | Get an order |
| PATCH | `/orders/:id/status` | Update order status |
| DELETE | `/orders/:id` | Delete an order |

## Example request

```bash
curl -X POST http://localhost:3000/tenants \
  -H "Content-Type: application/json" \
  -d '{"name":"Acme Inc","slug":"acme"}'
```
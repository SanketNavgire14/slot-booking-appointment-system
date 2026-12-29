# Appointment Booking API

A REST API for booking appointments with service providers (doctors, consultants, etc.). Users browse providers and book a time. Providers confirm, complete or cancel bookings. Admins manage user roles.

The main focus of this project is correct booking logic: no double bookings even when requests arrive at the same time, strict status transitions, and role-based access control.

## Tech stack

- **Node.js** and **Express** (REST API)
- **PostgreSQL** with **Prisma** ORM
- **Zod** for request validation
- **JWT** (HS256) and **bcrypt** for authentication
- **helmet**, **cors**, **express-rate-limit**, **morgan**

## Features

- Register and login with JWT authentication
- Three roles: `USER`, `PROVIDER`, `ADMIN` (role-based access control)
- Providers create a profile (specialist, price, slot duration) and update it
- Users list providers and book an appointment at a start time
- Double-booking protection using a database transaction and PostgreSQL advisory locks
- Booking lifecycle: `PENDING` -> `CONFIRMED` -> `COMPLETED` / `NO_SHOW`, or `CANCELLED`
- Users see their own bookings, providers see bookings made with them
- Centralised error handling with consistent JSON errors
- Login and registration rate limiting

## Project structure

```
prisma/
  schema.prisma        # data models
  migrations/          # SQL migrations
src/
  server.js            # starts the server, graceful shutdown
  app.js               # express app, middleware, route mounting
  config/              # env validation, prisma client
  router/              # route definitions
  controller/          # request/response handling
  service/             # business logic and database queries
  validator/           # zod schemas
  middleware/          # auth (JWT), rbac, validation, rate limit, errors
  utils/               # appError class
```

Request flow: `router -> middleware (auth, role, validation) -> controller -> service -> Prisma`.

## Getting started

### Prerequisites

- Node.js 22.18 or newer (the Prisma client is generated as TypeScript and imported directly)
- PostgreSQL running locally or remotely

### Setup

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install

cp .env.example .env     # then edit the values in .env

npx prisma generate
npx prisma migrate deploy

node src/server.js       # or the start/dev script from package.json
```

The API runs on `http://localhost:8080` by default.

### Environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for signing tokens, at least 32 characters |
| `EXPIRE_IN` | Token lifetime, for example `30m` (default `30m`) |
| `NODE_ENV` | `development` or `production` |
| `PORT` | Port to listen on (default `8080`) |

### Creating a provider or admin

New accounts are always created with the `USER` role. To create the first admin, change the role directly in the database:

```sql
UPDATE "user" SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

After that, an admin can promote any user to `PROVIDER` with `PATCH /v1/user/:id/role`. A user with the `PROVIDER` role then creates their provider profile with `POST /v1/provider/slot/create`.

## API endpoints

All routes are prefixed with `/v1`. Except register and login, every route needs the header `Authorization: Bearer <token>`.

### Auth

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/v1/auth/register` | Public | Create an account (rate limited) |
| POST | `/v1/auth/login` | Public | Login and receive a token (rate limited) |

### User

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/v1/user/me` | Any logged-in user | Own profile |
| PATCH | `/v1/user/update` | Any logged-in user | Update name, email or password (changing the password needs the old one) |
| GET | `/v1/user` | ADMIN | List all users |
| GET | `/v1/user/:id` | ADMIN | Get a user by id |
| PATCH | `/v1/user/:id/role` | ADMIN | Set a user's role to `USER` or `PROVIDER` |

### Provider

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/v1/provider/slot/create` | PROVIDER | Create own provider profile |
| GET | `/v1/provider/slot/list` | Any logged-in user | List providers (id, name, specialist, price, slot duration) |
| PATCH | `/v1/provider/service/update` | PROVIDER | Update own provider profile |

### Booking

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/v1/booking/book/:id` | USER | Book a provider (`:id` is the provider id) |
| GET | `/v1/booking/me` | USER | Own bookings |
| PATCH | `/v1/booking/:id/cancel` | USER | Cancel own booking |
| PATCH | `/v1/booking/:id/status` | PROVIDER | Change status of a booking made with this provider |
| GET | `/v1/booking/provider/slot` | PROVIDER | Own pending and confirmed bookings |

### Example requests

Register:

```json
POST /v1/auth/register
{ "name": "Rahul", "email": "rahul@example.com", "password": "my-strong-password" }
```

Book an appointment (start time in ISO format, UTC recommended):

```json
POST /v1/booking/book/<providerId>
{ "startTime": "2026-12-30T10:00:00.000Z" }
```

The end time is calculated automatically from the provider's `slotDurationMinutes`.

Provider changes booking status:

```json
PATCH /v1/booking/<bookingId>/status
{ "status": "CONFIRMED" }
```

Errors always look like this:

```json
{ "status": "fail", "message": "Requested time overlaps an existing appointment" }
```

## Design decisions

### Preventing double bookings

Checking "is the slot free?" and then inserting is a race condition: two requests can both see the slot as free. The booking service handles this inside a single database transaction:

1. It takes a PostgreSQL advisory lock (`pg_advisory_xact_lock`) on the provider, so bookings for the same provider are processed one at a time.
2. It takes a second advisory lock on the user, so the per-user booking limit cannot be bypassed with parallel requests.
3. Under the lock it checks for overlapping bookings (`existing.start < new.end AND existing.end > new.start`, ignoring cancelled and no-show bookings).
4. If nothing overlaps, it inserts the booking as `PENDING`. Otherwise it returns `409`.

The locks are released automatically when the transaction ends. A user can have at most 10 active (`PENDING` or `CONFIRMED`) bookings.

### Booking status transitions

| From | To | Who |
|---|---|---|
| `PENDING` | `CONFIRMED` | Provider |
| `PENDING` | `CANCELLED` | Provider (reject) |
| `CONFIRMED` | `COMPLETED` or `NO_SHOW` | Provider |
| `PENDING` or `CONFIRMED` | `CANCELLED` | User |

Anything else is rejected. Updates use `updateMany` with the expected current status in the `where` clause, so if two requests try to change the same booking at once, only one succeeds and the other gets an error.

### Security

- Passwords are hashed with bcrypt (cost 12) and never returned in responses.
- JWTs are signed with HS256, with issuer and audience checked on every request. The token contains only the user id. The role is read from the database on each request, so a role change takes effect immediately.
- Request bodies are validated with strict Zod schemas that reject unknown fields. This blocks mass assignment, for example sending `role` when updating a profile.
- Login and registration are rate limited per IP.
- Login returns the same error for a wrong email and a wrong password.
- Server errors are logged but never leak internal details to the client.
- `helmet` sets secure HTTP headers and the request body size is limited to 10 KB.

## Known limitations and future work

- There is no endpoint yet to list free slots of a provider for a given date. Users send their preferred `startTime`, and an overlapping time returns `409`.
- Providers do not have working hours yet, so any future time can be requested.
- The `totalslot` field on a provider is stored but not used in the booking logic yet.
- No pagination on list endpoints.
- Automated tests are not added yet.
- The rate limiter keeps counts in memory, so with several server instances it should use a shared store such as Redis.
- Possible additions: working hours per provider, slot availability endpoint, email notifications, Docker setup, OpenAPI documentation.

## Author

<Your Name> - [GitHub](https://github.com/<your-username>)

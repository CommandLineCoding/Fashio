# Fashio API Contracts

## Global Requirements & Configuration

- **Base URL:** `http://HOST:PORT/api` (every route below is mounted under `/api`)
- **Default Content-Type:** `application/json`
- **Trailing slash:** required on every route. A `POST` without it returns `500` in development
- **Timestamp format:** ISO 8601 in UTC (e.g. `2026-12-09T21:03:36.514703Z`)
- **IDs:** user IDs in responses are profile UUIDs
- **Auth:** none of the current endpoints require it
- **CORS:** not configured, so browsers on another origin are blocked

This document describes what the server does today, including the rough edges. If you change an endpoint, update this file in the same pull request.

### Response shapes

Successful `register` and `login` responses use an envelope:

```json
{
  "success": true,
  "data": { }
}
```

Errors do **not** use the envelope. They are Django REST Framework's standard bodies: field names mapped to lists of messages, `non_field_errors`, `detail`, or (OAuth routes) `error`.

### Tokens

| Token | Lifetime | Notes |
|---|---|---|
| Access token | 5 minutes | HS256 JWT signed with `SECRET_KEY`. Claims: `user_id`, `token_type`, `exp`, `iat`, `jti` |
| Refresh token | 1 day | Same signing key and claims. No endpoint accepts it yet |

The project's default DRF authentication class is still `TokenAuthentication`, so these JWTs will not authenticate a protected route until it is changed to simplejwt's class.

---

## API Overview

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | [/api/auth/register/](#1-register-user) | No | Create an account |
| POST | [/api/auth/login/](#2-login-user) | No | Log in and receive a token pair |
| GET | [/api/auth/{provider}/](#3-oauth-redirect) | No | Start OAuth sign-in (Google only) |
| GET | [/api/auth/{provider}/callback/](#4-oauth-callback) | No | OAuth callback |

Django's admin site is at `/admin/`.

---

## Authentication Endpoints

### 1. Register User

`POST /api/auth/register/`

#### Request Body

```json
{
  "username": "asha_01",
  "email": "asha@example.com",
  "password": "a-long-passphrase"
}
```

#### Validation rules

| Field | Rule |
|---|---|
| `username` | Required, letters, digits and `_` only, unique |
| `email` | Must be a valid address if sent. Effectively required, see the note below |
| `password` | Required, not blank. No length or strength rules yet |

> **Note:** a request with no `email` field passes validation and then fails with `500`. Always send it.

#### `201 Created`

```json
{
  "success": true,
  "data": {
    "tokens": {
      "access_token": "<jwt>",
      "refresh_token": "<jwt>"
    },
    "user": {
      "id": "fc5e4aac-26e3-468a-baf6-ff835f83e6ef",
      "username": "asha_01",
      "email": "asha@example.com",
      "created_at": "2026-12-09T21:03:36.514703Z"
    }
  }
}
```

#### `400 Bad Request`

```json
{ "username": ["Username already exists"] }
```

```json
{
  "username": ["Username should contain only alpha,numerics and underscore"],
  "email": ["Enter a valid email address."],
  "password": ["This field may not be blank."]
}
```

### 2. Login User

`POST /api/auth/login/`

Log in with the **username**. Email and phone number are not accepted.

#### Request Body

```json
{
  "username": "asha_01",
  "password": "a-long-passphrase"
}
```

#### `200 OK`

```json
{
  "success": true,
  "data": {
    "tokens": {
      "access_token": "<jwt>",
      "refresh_token": "<jwt>"
    },
    "user": {
      "id": "fc5e4aac-26e3-468a-baf6-ff835f83e6ef",
      "username": "asha_01",
      "created_at": "2026-12-09T21:03:36.514703Z"
    }
  }
}
```

Unlike register, the user object has no `email`.

#### `400 Bad Request`

```json
{ "non_field_errors": ["Invalid username or password"] }
```

```json
{
  "username": ["This field is required."],
  "password": ["This field is required."]
}
```

#### `405 Method Not Allowed`

```json
{ "detail": "Method \"GET\" not allowed." }
```

### 3. OAuth Redirect

`GET /api/auth/{provider}/`

`google` is the only provider.

#### `302 Found`

Redirects to `https://accounts.google.com/o/oauth2/v2/auth` with `client_id`, `redirect_uri`, `response_type=code`, `scope=openid email profile` and `access_type=offline`.

`redirect_uri` is taken from `GOOGLE_REDIRECT_URI`. With the current `.env.example`, which sets `GOOGLE_REDIRECT_URL`, it is sent as `None` and Google rejects the request.

#### `400 Bad Request`

```json
{ "error": "Unsupported provider" }
```

### 4. OAuth Callback

`GET /api/auth/{provider}/callback/?code=...`

Exchanges the code with Google and returns Google's user information as received. It does **not** create a Fashio account or issue tokens yet. The success response has not been verified against a real Google client.

#### `400 Bad Request`

```json
{ "error": "Unsupported provider" }
```

```json
{ "error": "Authorization code missing" }
```

```json
{ "error": "Failed to get access_token" }
```

---

## Expected by the frontend, not implemented yet

The client already calls these when it runs against a real API. Implementing them with these shapes needs no frontend change.

| Method | Endpoint | Request body | Expected success |
|---|---|---|---|
| POST | `/api/auth/token/refresh/` | `{ "refresh": "<jwt>" }` | `{ "access": "<jwt>" }` |
| POST | `/api/auth/password/forgot/` | `{ "email": "..." }` | `200` |
| POST | `/api/auth/password/reset/` | `{ "token": "...", "password": "..." }` | `200` |

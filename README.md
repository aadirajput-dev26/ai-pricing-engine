# AI Pricing Engine

A configurable backend service to calculate AI model usage costs across different providers using official pricing plans.

The engine is designed to support multiple AI providers (OpenAI, Anthropic, Gemini, etc.) without changing the calculation logic. Pricing plans are stored separately from the calculation engine, making the system extensible and easy to maintain.

---

## ✨ Features

- Generic pricing engine
- Provider-independent architecture
- Versioned pricing plans
- Multiple pricing modes (Standard, Batch, Flex, Priority, etc.)
- In-memory cache for low-latency lookups
- Repository-Service architecture
- CRUD APIs for pricing plan management
- REST API for cost calculation
- Input validation
- API Key protected admin endpoints

---

## 🏗️ Architecture

```
                Client
                   │
                   ▼
          Cost Calculation API
                   │
                   ▼
             Service Layer
                   │
                   ▼
          In-Memory Cache
             (Hot Cache)
                   │
             Cache Miss
                   ▼
              MongoDB
                   │
                   ▼
          Pricing Engine
```

---

## 📁 Project Structure

```
src
├── cache
├── config
├── controllers
├── middleware
├── models
├── repositories
├── routes
├── services
├── utils
├── app.js
└── index.js
```

---

## ⚙️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

---

## 🚀 API Endpoints

### Pricing Plan APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/pricing-plans` | Create pricing plan |
| GET | `/api/v1/pricing-plans` | Get all pricing plans |
| GET | `/api/v1/pricing-plans/:id` | Get pricing plan by id |
| PATCH | `/api/v1/pricing-plans/:id` | Update pricing plan |
| DELETE | `/api/v1/pricing-plans/:id` | Delete pricing plan |

> These endpoints are protected using an Admin API Key.

---

### Cost API

| Method | Endpoint |
|---------|----------|
| POST | `/api/v1/cost/calculate` |

Example Request

```json
{
  "provider": "openai",
  "model": "gpt-5.5",
  "pricingMode": "standard",
  "usage": {
    "input_token": 1000000,
    "cached_input_token": 500000,
    "output_token": 250000
  }
}
```

Example Response

```json
{
  "success": true,
  "data": {
    "provider": "openai",
    "model": "gpt-5.5",
    "pricingMode": "standard",
    "currency": "USD",
    "breakdown": [
      {
        "dimension": "input_token",
        "usage": 1000000,
        "unitPrice": 1.25,
        "cost": 1.25
      }
    ],
    "totalCost": 3.75
  }
}
```

---

## 🧠 How It Works

1. Client sends a calculation request.
2. The engine validates the request.
3. The active pricing plan is loaded from the in-memory cache.
4. If the cache is empty, pricing plans are loaded from MongoDB.
5. The Pricing Engine performs deterministic cost calculation.
6. A detailed cost breakdown is returned.

---

## 🔐 Authentication

Pricing management endpoints require an Admin API Key.

```
x-api-key: YOUR_ADMIN_API_KEY
```

---

## 📌 Design Principles

- Separation of Concerns
- Repository Pattern
- Service Layer Pattern
- Config-driven pricing
- Versioned pricing plans
- In-memory caching
- Extensible architecture

---

## 🚧 Roadmap

- OpenAI Chat Models
- OpenAI Image Models
- Audio Models
- Video Models
- Anthropic Support
- Gemini Support
- Historical pricing versions
- Pricing comparison
- Admin Dashboard
- Docker Support
- Unit & Integration Tests

---
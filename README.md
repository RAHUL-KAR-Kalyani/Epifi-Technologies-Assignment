# URL Monitoring Dashboard

## 1. Setup

### Prerequisites

* Docker Desktop installed and running

### Start the Application

```bash
docker compose up --build
```

The application will be available at:

* Frontend: http://localhost:5173
* Backend API: http://localhost:8000

---

## 2. Testing Steps

### Test Case 1: Working URL

Add the following URL:

```text
https://www.google.com
```

Expected Result:

* Status changes to **UP**
* Response Time displays a value in milliseconds
* Last Checked updates after each monitoring cycle

### Test Case 2: Intentionally Broken URL

Add the following URL:

```text
https://this-url-does-not-exist-123456.com
```

Expected Result:

* Status changes to **DOWN**
* Response Time remains empty or null
* Last Checked continues updating during monitoring cycles

### Additional Test

Add a URL without a protocol:

```text
google.com
```

The backend automatically converts it to:

```text
https://google.com
```

and monitors it normally.

---

## 3. System Architecture

### Components

* React Frontend
* Express Backend
* MongoDB Database
* Node-Cron Monitoring Service

### Monitoring Flow

```text
User Adds URL
       │
       ▼
MongoDB Stores URL
       │
       ▼
Cron Job Runs Every Minute
       │
       ▼
Axios Sends HTTP Request
       │
 ┌─────┴─────┐
 │           │
 ▼           ▼
Success     Failure
 │           │
 ▼           ▼
UP         DOWN
 │           │
 └─────┬─────┘
       ▼
MongoDB Updated
       ▼
React Dashboard Refreshes
```

---

## 4. Deployment Sketch

### AWS Example

```yaml
services:
  frontend:
    hosting: S3 + CloudFront

  backend:
    hosting: ECS Fargate

  database:
    service: MongoDB Atlas

  monitoring:
    service: Node-Cron running inside backend container

  container_registry:
    service: Amazon ECR
```

### Production Architecture

```text
Users
  │
  ▼
CloudFront
  │
  ▼
React Frontend (S3)
  │
  ▼
Express API (ECS Fargate)
  │
  ▼
MongoDB Atlas

Cron Monitoring Service
  │
  └── Periodically checks URLs and updates status
```

# AI Collaboration Log

## AI Tech Stack

### Primary AI Assistant

* ChatGPT (GPT-5.5)

### Usage Areas

* Backend project structure generation
* MongoDB schema design
* Express route and controller generation
* URL monitoring service implementation
* Node-Cron integration
* React dashboard UI generation
* Docker Compose setup
* Debugging and troubleshooting

---

## The Prompts That Shipped It

### Backend Architecture

Prompt:

"Create a URL uptime monitoring application using Express, MongoDB, Mongoose, Axios and node-cron. The system should allow users to add URLs and periodically check whether they are UP or DOWN."

Generated Outcome:

* MonitoredUrl schema
* HealthCheck schema
* Express routes
* Controller structure
* Monitoring service

---

### Monitoring Service

Prompt:

"Generate a monitoring service that checks all stored URLs every minute, measures response time and updates status in MongoDB."

Generated Outcome:

* Axios-based URL checking
* Response time calculation
* Health check history storage
* Cron integration

---

### Frontend Dashboard

Prompt:

"Create a React dashboard that displays monitored URLs, status, response time and last checked timestamp."

Generated Outcome:

* React component structure
* Data fetching logic
* Table rendering
* Periodic refresh implementation

---

### UI Improvements

Prompt:

"Convert the dashboard into a modern Tailwind CSS monitoring dashboard with status badges, summary cards and responsive design."

Generated Outcome:

* Tailwind-based UI
* Status indicators
* Dashboard layout
* Improved visual presentation

---

### Docker Setup

Prompt:

"Generate a docker-compose configuration for React frontend, Express backend and MongoDB."

Generated Outcome:

* Multi-service Docker Compose configuration
* Container networking setup
* Environment variable configuration

---

## Course Corrections

### Issue 1: Manual Status Selection

Initial AI-generated implementation allowed users to manually select:

* UP
* DOWN

while creating a URL.

Problem:

An uptime monitoring system should determine availability automatically rather than relying on user input.

Resolution:

The status dropdown was removed from the frontend and status updates were delegated entirely to the monitoring service.

---

### Issue 2: Incorrect Response Time Storage

Initial implementation stored:

```js
lastResponseTime: new Date().getTime()
```

Problem:

This stores a Unix timestamp rather than the actual HTTP response duration.

Resolution:

Response time calculation was refactored to:

```js
const startTime = Date.now();

const response = await axios.get(url);

const responseTime = Date.now() - startTime;
```

This now records actual request latency in milliseconds.

---

### Issue 3: Invalid URL Monitoring Failures

During testing, URLs such as:

```text
www.google.com
www.facebook.com
```

were automatically being marked as DOWN.

Investigation:

Additional logging was added to the monitoring service.

Observed Error:

```text
TypeError: Invalid URL
```

Root Cause:

Axios requires fully qualified URLs containing a protocol:

```text
https://www.google.com
```

Resolution:

Backend validation was introduced to automatically prepend:

```text
https://
```

when users enter a URL without a protocol.

---

### Issue 4: Monitoring Verification

AI-generated code initially appeared to incorrectly mark URLs as DOWN.

Investigation revealed the monitoring service was functioning correctly.

The actual cause was:

* Invalid URL formatting
* Non-existent domains
* Failed DNS resolution

The monitoring workflow was retained because the observed behavior matched the intended design of an uptime monitoring system.

---

## Reflection

AI significantly accelerated project development by generating boilerplate code, suggesting architecture patterns and assisting with debugging. However, multiple generated solutions required validation and correction before being suitable for production-style usage. The final implementation reflects both AI-assisted generation and manual engineering review.

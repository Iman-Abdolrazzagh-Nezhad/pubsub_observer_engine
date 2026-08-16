# Node.js Pub/Sub Notification Service (Observer Pattern)

A lightweight, asynchronous, and fault-tolerant Pub/Sub (Observer behavioral design pattern) notification service built from scratch in Node.js, featuring topic-based routing, wildcard matching, and resilient error handling.

## Architecture & Features

- **Decoupled Architecture:** Publishers and subscribers interact through a central event broker (`PubSubEmitter`) without direct dependencies.
- **Topic-Based Routing & Wildcards:** Supports exact event matching (e.g., `channel:newVideo`), partial wildcards (e.g., `web:*`), and global wildcards (`*`)[cite: 1, 2].
- **Asynchronous & Non-Blocking:** Leverages ES6 Promises and `Promise.allSettled` to distribute notifications concurrently.
- **Fault-Tolerant Execution:** Built-in isolation using `try...catch` blocks ensures that a failing subscriber will not crash the application or block other active subscribers[cite: 2].

---

## 📂 Project Structure

```text
├── Pub-SubEventHandler.js  # The core broker managing subscriptions, routing, and async safety
├── Notifiers.js            # Concrete observer classes (EmailNotifier, SmsNotifier)
├── events.js               # Event data definitions and payloads
└── test.js                 # Integration and stress test script
```

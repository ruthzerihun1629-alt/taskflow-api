
# Week 01 — Network Investigation

## 1. What is HTTP?

HTTP (Hypertext Transfer Protocol) is a communication
protocol used by clients and servers to exchange data.

For example, when Postman sends a request to TaskFlow API,
the Node.js server receives the request and sends a response.

## 2. How HTTP communication works

HTTP follows a request-response model.

1. A client sends an HTTP request.
2. The server receives and processes the request.
3. The server generates a response.
4. The client receives the response.

## 3. HTTP Methods

- GET: Retrieves information from a server.
- POST: Sends information to a server.
- PUT: Updates existing information.
- PATCH: Updates part of existing information.
- DELETE: Removes information.

In Week 01, TaskFlow uses GET requests.

## 4. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK — Request successful |
| 201 | Created — Resource created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

TaskFlow currently uses 200 and 404.

## 5. Understanding localhost and ports

Localhost refers to the computer running the server.

TaskFlow listens on port 3000.

Its local address is:

http://localhost:3000

The port identifies the application receiving
the network communication on the computer.

## 6. Understanding JSON

JSON (JavaScript Object Notation) is a lightweight
format for exchanging data.

Example:

{
  "message": "Welcome to TaskFlow API!",
  "status": "running"
}

JSON makes it easier for different applications
to exchange structured information.

## 7. API Communication Investigation

For this experiment, I used the public API:

https://jsonplaceholder.typicode.com/todos

I created a JavaScript script using the Fetch API
to send a GET request and retrieve TODO information.

The response contains fields such as:

- userId
- id
- title
- completed

The experiment demonstrated how one application
can request data from another application over HTTP.

## 8. Tools Used

- Node.js: Runs the server.
- HTTP module: Creates the raw HTTP server.
- Postman: Tests HTTP requests and responses.
- JSONPlaceholder: Provides public test data.
- Git and GitHub: Manage project versions and collaboration.

## 9. Conclusion

This investigation helped me understand the HTTP
request-response cycle, HTTP methods, status codes,
JSON data, localhost, ports, and communication
between applications using APIs.

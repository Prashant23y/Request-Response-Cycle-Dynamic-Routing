# Simple Express User Routes App

## Setup Instructions

1. Open VS code and create a folder.
2. Run `npm install` to install dependencies.
3. Start the server with `node server.js`.

## Routes

- **GET /users/get** → Returns a single dummy user.
- **GET /users/list** → Returns a list of three dummy users.
- **Any other route** → Returns `{ "error": "404 Not Found" }`.

## Example URLs

- http://localhost:3000/users/get
- http://localhost:3000/users/list

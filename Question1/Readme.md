# Express Basic Server

## Setup Instructions

1. Open VS code and create a folder.
2. Run `npm install` to install dependencies.
3. Start the server using `node server.js`.

## Routes

- **GET /home** → Returns HTML: "Welcome to Home Page"
- **GET /aboutus** → Returns JSON: `{ "message": "Welcome to About Us" }`
- **GET /contactus** → Returns dummy contact details
- **Any other route** → Returns "404 Not Found"

## Test

Open in browser or Postman:

- http://localhost:3000/home
- http://localhost:3000/aboutus
- http://localhost:3000/contactus

# notes-app-back-end

REST API for notes, built with Node.js and [Hapi](https://hapi.dev). It started as an exercise in Dicoding's back-end course; I later added input validation and tests.

Notes are kept in memory, so they disappear when the server stops.

## Run

```
npm install
npm start
```

The API runs at `http://localhost:5000`. Set `PORT` to use another port.

## Endpoints

| Method | Path | Result |
|---|---|---|
| POST | `/notes` | Add a note |
| GET | `/notes` | List all notes |
| GET | `/notes/{id}` | Read one note |
| PUT | `/notes/{id}` | Replace a note |
| DELETE | `/notes/{id}` | Delete a note |

`POST` and `PUT` expect all three fields:

```json
{ "title": "Shopping", "tags": ["home"], "body": "Milk and eggs" }
```

A missing or invalid field returns `400`, and an unknown id returns `404`. Response messages are in Indonesian.

## Checks

```
npm test
npm run lint
```

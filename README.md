# Socket — realTime ChatApp

A minimal real-time chat application using Express and Socket.IO.

## Features

- Serve a static client from the `public/` folder
- Real-time message broadcasting using Socket.IO
- Simple, zero-configuration setup for local development

## Requirements

- Node.js 14+ (recommended)
- npm (or a compatible Node package manager)

## Install

1. Clone the repository or download the project files.
2. From the project root, install dependencies:

```bash
npm install
```

Dependencies declared in `package.json`:

- express
- socket.io

## Run the app

Start the server:

```bash
node server.js
```

Open your browser at http://localhost:3000. The server serves the static client from the `public/` folder.

The server listens on port 3000 by default (see `server.js`). When a client connects, messages emitted on the `chat message` channel are broadcast to all connected clients.

## Project structure

- `server.js` — Express + Socket.IO server. Listens on port 3000 and serves `public/`.
- `package.json` — project metadata and dependencies.
- `public/` — static client files (HTML/CSS/JS):
  - `index.html` — main client UI
  - `client.js` — client-side Socket.IO code
  - `style.css` — basic styles

## Development notes

- The project uses CommonJS modules (see `package.json` "type").
- `server.js` logs connections, messages, and disconnections to the console.

## Troubleshooting

- If port 3000 is in use, stop the process using it or change the port in `server.js`.
- If you add new dependencies, run `npm install` again.

## License

ISC — see `package.json` for license and author info.

---

If you'd like, I can also: add a start script to `package.json`, improve the client UI in `public/`, or add a small test to verify the server starts. Tell me which you'd prefer next.

## MaintainedBy

~ Supriyo Malakar (Smalakar)
import { port } from "./config.js";
import app from "./index.js";

function serve() {
    console.log(`Server waiting on http://localhost:${port}`)
}

app.listen(port, serve)
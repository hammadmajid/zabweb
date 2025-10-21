import express from "express";

const app = express();

app.get("/", (req, response) => {
    response.send(`
        <!DOCTYPE html>
        <html>
            <head>
                <title>zabweb</title>
            </head>
            <body>
                <h1>Hello World</h1>
            </body>
        </html>
    `);
})

export default app;
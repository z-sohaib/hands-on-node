// import http from "http";

// http
//   .createServer((req, res) => {
//     console.log(req.method);
//     console.log(req.url);
//     console.log(req.httpVersion);

//     res.statusCode = 200;
//     res.setHeader("Content-Type", "text/html");
//     res.write("<h1>Hello, World!</h1>");

//     res.end();
//   })
//   .listen(3000);
const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

// mimeType Object maps each extension to its appropriate content type
const mimeType = {
  ".ico": "image/x-icon",
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpg",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
  ".doc": "application/msword",
  ".eot": "application/vnd.ms-fontobject",
  ".ttf": "application/x-font-ttf",
};

http
  .createServer((request, response) => {
    // Parse URL
    let parsedURL = url.parse(request.url, true);

    // Remove extra characters (for example /index.html/ becomes /index.html)
    let file_path = parsedURL.path.replace(/^\/+|\/+$/g, "");

    // Serve index.html as default file
    if (file_path === "") {
      file_path = "index.html";
    }

    // Construct the file path
    let file = __dirname + "/public/" + file_path;

    // Read the file and return it on the callback
    fs.readFile(file, function (err, content) {
      // Check for errors (requested file cannot be found in the public folder)
      if (err) {
        // Set the status code as 404 meaning resource not found
        response.statusCode = 404;

        // Close the response, return an error
        response.end();
      } else {
        // Specify the content type in the response
        response.setHeader("X-Content-Type-Options", "nosniff");

        // Extract the extension from the path of the file
        const extension = path.parse(file).ext;

        // Get the corresponding content-type
        const mime = mimeType[extension]; // similar to mimeType[".html"] => "text/html"

        // Set the content type in the header as the correct type depending on the requested file
        response.writeHead(200, { "Content-type": mime });

        // Close the response, return the content of the file
        response.end(content);
      }
    });
  })
  .listen(3000);

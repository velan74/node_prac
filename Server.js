const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  const { url, method } = req;

  
  console.log(`Request => Method: ${method} | URL: ${url}`);
  console.log("hello word");

  if (url === "/submit" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const data = JSON.parse(body);

      console.log("Received Data:", data);
      const filePath = path.join(__dirname, "data.json");
      let existd = [];

      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        if (fileContent.trim() !== "") {
          existd = JSON.parse(fileContent);
        }
      }
      existd.push(data);

      fs.writeFileSync(filePath, JSON.stringify(existd, null, 2));

      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Form received successfully!");
    });

    return;
  }

  if (url === "/" && method === "GET") {
    const htmlPage = fs.readFileSync(
      path.join(__dirname, "htmlpages", "home.html")
    );
    res.setHeader("Content-Type", "text/html");
    res.write(htmlPage);
    res.end();
  } else if (url === "/about" && method === "GET") {
    const htmlPage = fs.readFileSync(
      path.join(__dirname, "htmlpages", "about.html")
    );
    res.setHeader("Content-Type", "text/html");
    res.write(htmlPage);
    res.end();
  } else if (url === "/contact" && method === "GET") {
    const htmlPage = fs.readFileSync(
      path.join(__dirname, "htmlpages", "contact.html")
    );
    res.setHeader("Content-Type", "text/html");
    res.write(htmlPage);
    res.end();
  } else if (url === "/signup" && method === "GET") {
    let htmlPage = fs.readFileSync(
      path.join(__dirname, "htmlpages", "signup.html")
    );
    res.write(htmlPage);
    res.end();
  } else {
    const htmlPage = fs.readFileSync(
      path.join(__dirname, "htmlpages", "notfound.html")
    );
    res.setHeader("Content-Type", "text/html");
    res.write(htmlPage);
    res.end();
  }
});

server.listen(8000, () => {
  console.log("Server running at http://localhost:2025");
});

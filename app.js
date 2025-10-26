const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Server</title></head>");
    res.write("<body><h1>Hello World with Maryum!! </h1></body>");
    res.write("</html>");
    return res.end();
  } else if (req.url=== "/product") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Server</title></head>");
    res.write("<body><h1>Product</h1></body>");
    res.write("</html>");                                 
    return res.end();
  } else {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Server</title></head>");
    res.write("<body><h1>404 error</h1></body>");
    res.write("</html>");
    res.end();
  }
});

//server.listen(3000);

const port = 4000;
server.listen(port, () => {
  console.log(`Server Has Start http://localhost: ${port} `);
});

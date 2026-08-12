const http = require("http");
http
  .createServer(function (request, response) {
    if (request.method == "GET" && request.url == "/") {
      response.writeHead(200, {
        "Content-Type": "application/json",
        "access-control-allow-origin": "*",
      });
      response.end(
        JSON.stringify([
          {
            id: 1,
            country: "Iran",
            week: [
              { id: 1, name: "sat", temperature: "34", humidity: "40%", windSpeed: "15km/h", statous: "sunny" },
              { id: 2, name: "sun", temperature: "32", humidity: "45%", windSpeed: "12km/h", statous: "cloudy" },
              { id: 3, name: "mon", temperature: "30", humidity: "50%", windSpeed: "10km/h", statous: "sunny" },
              { id: 4, name: "tue", temperature: "29", humidity: "55%", windSpeed: "14km/h", statous: "rainy" },
              { id: 5, name: "wed", temperature: "28", humidity: "60%", windSpeed: "9km/h", statous: "stormy" },
              { id: 6, name: "thu", temperature: "31", humidity: "52%", windSpeed: "13km/h", statous: "cloudy" },
              { id: 7, name: "fri", temperature: "33", humidity: "48%", windSpeed: "11km/h", statous: "sunny" },
            ],
          },
          {
            id: 2,
            country: "USA",
            week: [
              { id: 1, name: "sat", temperature: "25", humidity: "55%", windSpeed: "20km/h", statous: "rainy" },
              { id: 2, name: "sun", temperature: "27", humidity: "50%", windSpeed: "18km/h", statous: "sunny" },
              { id: 3, name: "mon", temperature: "26", humidity: "47%", windSpeed: "15km/h", statous: "cloudy" },
              { id: 4, name: "tue", temperature: "24", humidity: "52%", windSpeed: "10km/h", statous: "sunny" },
              { id: 5, name: "wed", temperature: "23", humidity: "60%", windSpeed: "12km/h", statous: "stormy" },
              { id: 6, name: "thu", temperature: "22", humidity: "65%", windSpeed: "9km/h", statous: "rainy" },
              { id: 7, name: "fri", temperature: "28", humidity: "58%", windSpeed: "14km/h", statous: "sunny" },
            ],
          },
          {
            id: 3,
            country: "Germany",
            week: [
              { id: 1, name: "sat", temperature: "18", humidity: "70%", windSpeed: "8km/h", statous: "cloudy" },
              { id: 2, name: "sun", temperature: "19", humidity: "68%", windSpeed: "10km/h", statous: "rainy" },
              { id: 3, name: "mon", temperature: "17", humidity: "75%", windSpeed: "7km/h", statous: "stormy" },
              { id: 4, name: "tue", temperature: "16", humidity: "80%", windSpeed: "6km/h", statous: "rainy" },
              { id: 5, name: "wed", temperature: "15", humidity: "78%", windSpeed: "9km/h", statous: "cloudy" },
              { id: 6, name: "thu", temperature: "17", humidity: "72%", windSpeed: "11km/h", statous: "sunny" },
              { id: 7, name: "fri", temperature: "18", humidity: "74%", windSpeed: "10km/h", statous: "sunny" },
            ],
          },
        ])
      );
    }
  })
  .listen(8081);

console.log("Server running at http://127.0.0.1:8081/");

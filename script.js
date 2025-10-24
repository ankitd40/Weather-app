const btn = document.getElementById("getWeather");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
  const city = document.getElementById("city").value.trim();
  if (city === "") {
    result.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const URL = `https://api.weatherapi.com/v1/current.json?key=cdd19444fbc14b0485171542252410&q=${city}&aqi=yes`;

  fetch(URL)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        result.innerHTML = `<p>${data.error.message}</p>`;
        return;
      }

      result.innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <h3>${data.current.temp_c}°C</h3>
        <p>${data.current.condition.text}</p>
        <img src="${data.current.condition.icon}" alt="Weather icon" />
        <p>💨 Wind: ${data.current.wind_kph} km/h</p>
        <p>💧 Humidity: ${data.current.humidity}%</p>
      `;
    })
    .catch(() => {
      result.innerHTML = "<p>Something went wrong. Try again!</p>";
    });
});

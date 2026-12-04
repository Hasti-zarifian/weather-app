const weather = {
  temperature: 14,
  description: "باران ملایم",
  min: 17,
  max: 21
};

function renderCurrent(weatherData) {

  const temperature = document.querySelector("#temperature");
  temperature.textContent = weatherData.temperature + "°";

  const description = document.querySelector("#description");
  description.textContent = weatherData.description;

  const min = document.querySelector("#min");
  min.textContent = "حداقل: " + weatherData.min + "°";

  const max = document.querySelector("#max");
  max.textContent = "حداکثر: " + weatherData.max + "°";

}

renderCurrent(weather);
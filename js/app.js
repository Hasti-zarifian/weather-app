
// اطلاعات شهرها
const cities = [

  {
    name: "تهران، تهران",
    weather: {
      temperature: 14,
      description: "باران ملایم",
      min: 17,
      max: 21,
      icon: "images/weather-rain.png"
    },
    forecast: [
      { day: "چهارشنبه", icon: "images/Cloud little rain.png", min: "۱۱°", max: "۱۸°" },
      { day: "پنجشنبه", icon: "images/Cloud mid rain.png", min: "۱۰°", max: "۱۵°" },
      { day: "جمعه", icon: "images/Cloud 3 zap.png", min: "۷°", max: "۱۲°" },
      { day: "شنبه", icon: "images/Cloud angled rain.png", min: "۵°", max: "۹°" },
      { day: "یکشنبه", icon: "images/Sun cloud mid rain.png", min: "۱۱°", max: "۱۴°" },
      { day: "دوشنبه", icon: "images/sun-cloud.png", min: "۱۷°", max: "۲۴°" }
    ]
  },

  {
    name: "شیراز، فارس",
    weather: {
      temperature: 24,
      description: "نیمه‌ابری",
      min: 18,
      max: 28,
      icon: "images/sun-cloud.png"
    },
    forecast: [
      { day: "چهارشنبه", icon: "images/sun-cloud.png", min: "۱۸°", max: "۲۸°" },
      { day: "پنجشنبه", icon: "images/sun-cloud.png", min: "۱۷°", max: "۲۶°" },
      { day: "جمعه", icon: "images/Sun cloud mid rain.png", min: "۱۵°", max: "۲۳°" },
      { day: "شنبه", icon: "images/Cloud little rain.png", min: "۱۴°", max: "۲۱°" },
      { day: "یکشنبه", icon: "images/sun-cloud.png", min: "۱۶°", max: "۲۵°" },
      { day: "دوشنبه", icon: "images/sun-cloud.png", min: "۱۹°", max: "۲۹°" }
    ]
  },

  {
    name: "شیروان، خراسان شمالی",
    weather: {
      temperature: 12,
      description: "بارانی",
      min: 8,
      max: 16,
      icon: "images/Cloud little rain.png"
    },
    forecast: [
      { day: "چهارشنبه", icon: "images/Cloud little rain.png", min: "۸°", max: "۱۶°" },
      { day: "پنجشنبه", icon: "images/Cloud mid rain.png", min: "۷°", max: "۱۴°" },
      { day: "جمعه", icon: "images/Cloud 3 zap.png", min: "۶°", max: "۱۲°" },
      { day: "شنبه", icon: "images/Cloud angled rain.png", min: "۵°", max: "۱۱°" },
      { day: "یکشنبه", icon: "images/sun-cloud.png", min: "۹°", max: "۱۷°" },
      { day: "دوشنبه", icon: "images/sun-cloud.png", min: "۱۰°", max: "۱۹°" }
    ]
  },

  {
    name: "شیرگاه، مازندران",
    weather: {
      temperature: 19,
      description: "باران ملایم",
      min: 15,
      max: 23,
      icon: "images/weather-rain.png"
    },
    forecast: [
      { day: "چهارشنبه", icon: "images/Cloud mid rain.png", min: "۱۵°", max: "۲۳°" },
      { day: "پنجشنبه", icon: "images/Cloud little rain.png", min: "۱۴°", max: "۲۱°" },
      { day: "جمعه", icon: "images/Cloud angled rain.png", min: "۱۳°", max: "۲۰°" },
      { day: "شنبه", icon: "images/Cloud 3 zap.png", min: "۱۲°", max: "۱۹°" },
      { day: "یکشنبه", icon: "images/Sun cloud mid rain.png", min: "۱۵°", max: "۲۴°" },
      { day: "دوشنبه", icon: "images/sun-cloud.png", min: "۱۶°", max: "۲۵°" }
    ]
  },

  {
    name: "شیرود، مازندران",
    weather: {
      temperature: 21,
      description: "بارانی",
      min: 17,
      max: 25,
      icon: "images/Cloud mid rain.png"
    },
    forecast: [
      { day: "چهارشنبه", icon: "images/Cloud mid rain.png", min: "۱۷°", max: "۲۵°" },
      { day: "پنجشنبه", icon: "images/Cloud little rain.png", min: "۱۶°", max: "۲۳°" },
      { day: "جمعه", icon: "images/Cloud angled rain.png", min: "۱۵°", max: "۲۲°" },
      { day: "شنبه", icon: "images/Cloud 3 zap.png", min: "۱۴°", max: "۲۰°" },
      { day: "یکشنبه", icon: "images/Sun cloud mid rain.png", min: "۱۷°", max: "۲۴°" },
      { day: "دوشنبه", icon: "images/sun-cloud.png", min: "۱۸°", max: "۲۶°" }
    ]
  }

];


// نمایش آب‌وهوای فعلی
function renderCurrent(weatherData) {

  const temperature = document.querySelector("#temperature");
  temperature.textContent = weatherData.temperature + "°";

  const description = document.querySelector("#description");
  description.textContent = weatherData.description;

  const min = document.querySelector("#min");
  min.textContent = weatherData.min + "°";

  const max = document.querySelector("#max");
  max.textContent = weatherData.max + "°";

  const weatherIcon = document.querySelector(".weather-icon");
  weatherIcon.src = weatherData.icon;
  weatherIcon.alt = weatherData.description;

}


// پیدا کردن ظرف پیش‌بینی
const forecastList = document.querySelector("#forecast-list");


// نمایش پیش‌بینی شش روز آینده
function renderForecast(forecastDays) {

  // پاک کردن ردیف‌های قبلی
  forecastList.textContent = "";

  for (const forecast of forecastDays) {

    const forecastRow = document.createElement("div");
    forecastRow.className = "forecast-row";

    const day = document.createElement("span");
    day.className = "forecast-day";
    day.textContent = forecast.day;

    const icon = document.createElement("img");
    icon.className = "forecast-icon";
    icon.src = forecast.icon;
    icon.alt = "";

    const max = document.createElement("span");
    max.className = "forecast-max";
    max.textContent = forecast.max + " حداکثر";

    const min = document.createElement("span");
    min.className = "forecast-min";
    min.textContent = forecast.min + " حداقل";

    forecastRow.appendChild(day);
    forecastRow.appendChild(icon);
    forecastRow.appendChild(max);
    forecastRow.appendChild(min);

    forecastList.appendChild(forecastRow);

  }

}


// عناصر جست‌وجوی شهر
const cityInput = document.querySelector("#city-input");
const citySuggestions = document.querySelector("#city-suggestions");

let selectedCity = cities[0];


// نمایش اطلاعات شهر انتخاب‌شده
function renderCity(city) {

  selectedCity = city;

  cityInput.value = city.name;

  renderCurrent(city.weather);
  renderForecast(city.forecast);

}


// بستن فهرست شهرها
function closeCities() {

  citySuggestions.hidden = true;
  document.body.classList.remove("search-open");
  cityInput.value = selectedCity.name;

}


// نمایش پیشنهاد شهرها
function showCities(searchText) {

  citySuggestions.textContent = "";
  document.body.classList.add("search-open");

  for (const city of cities) {

    if (city.name.includes(searchText)) {

      const option = document.createElement("button");
      option.className = "city-option";

      const icon = document.createElement("img");
      icon.src = "images/map-pin.svg";
      icon.alt = "";

      const name = document.createElement("span");
      name.textContent = city.name;

      option.appendChild(icon);
      option.appendChild(name);

      option.addEventListener("click", function() {

        renderCity(city);
        closeCities();

      });

      citySuggestions.appendChild(option);

    }

  }

  citySuggestions.hidden = citySuggestions.children.length === 0;

}


// باز کردن فهرست با کلیک
cityInput.addEventListener("click", function() {

  if (!document.body.classList.contains("search-open")) {
    cityInput.select();
    showCities("");
  }

});


// جست‌وجو هنگام تایپ
cityInput.addEventListener("input", function() {

  showCities(cityInput.value.trim());

});


// بستن فهرست با کلیک بیرون
document.addEventListener("click", function(event) {

  if (!event.target.closest(".location")) {

    closeCities();

  }

});


// نمایش اولیه تهران
renderCity(cities[0]);

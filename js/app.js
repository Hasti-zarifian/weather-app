
// دریافت اطلاعات آب‌وهوا از Open-Meteo
async function getWeatherData(latitude, longitude) {

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("خطا در دریافت اطلاعات آب‌وهوا");
  }

  const data = await response.json();

  return data;

}

// تبدیل کد آب‌وهوا به توضیح و آیکون
function getWeatherInfo(code, isNight = false) {

  if (code === 0) {
    return {
      description: isNight ? "صاف" : "آفتابی",
      icon: isNight ? "images/Moon stars.png" : "images/Sun.png"
    };
  }

  if ([1, 2].includes(code)) {
    return {
      description: "نیمه‌ابری",
      icon: isNight ? "images/Moon cloud.png" : "images/sun-cloud.png"
    };
  }

  if (code === 3) {
    return {
      description: "ابری",
      icon: "images/Cloud.png"
    };
  }

  if ([45, 48].includes(code)) {
    return {
      description: "مه‌آلود",
      icon: "images/Cloud.png"
    };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return {
      description: "نم‌نم باران",
      icon: "images/Cloud little rain.png"
    };
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return {
      description: "بارانی",
      icon: isNight ? "images/Moon cloud angled rain.png" : "images/weather-rain.png"
    };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      description: "برفی",
      icon: "images/Cloud snow.png"
    };
  }

  if ([80, 81, 82].includes(code)) {
    return {
      description: "رگبار باران",
      icon: isNight ? "images/Moon cloud angled rain.png" : "images/Cloud angled rain.png"
    };
  }

  if ([95, 96, 99].includes(code)) {
    return {
      description: "رعد و برق",
      icon: "images/Cloud 3 zap.png"
    };
  }

  return {
    description: "وضعیت نامشخص",
    icon: "images/Cloud.png"
  };

}

// اطلاعات شهرها و مختصات آن‌ها
const cities = [

  {
    name: "تهران، تهران",
    latitude: 35.712196,
    longitude: 51.368447
  },

  {
    name: "شیراز، فارس",
    latitude: 29.61031,
    longitude: 52.53113
  },

  {
    name: "شیروان، خراسان شمالی",
    latitude: 37.39669,
    longitude: 57.92952
  },

  {
    name: "شیرگاه، مازندران",
    latitude: 36.30167,
    longitude: 52.88194
  },

  {
    name: "شیرود، مازندران",
    latitude: 36.84500,
    longitude: 50.78944
  }

];


// عناصر صفحه
const temperature = document.querySelector("#temperature");
const description = document.querySelector("#description");
const min = document.querySelector("#min");
const max = document.querySelector("#max");

const weatherIcon = document.querySelector(".weather-icon");

const forecastList = document.querySelector("#forecast-list");

const cityInput = document.querySelector("#city-input");
const citySuggestions = document.querySelector("#city-suggestions");
const searchBack = document.querySelector("#search-back");
const searchClear = document.querySelector("#search-clear");

const loadingScreen = document.querySelector("#loading-screen");

const savedCityName = localStorage.getItem("selectedCity");

let selectedCity =
  cities.find(city => city.name === savedCityName) || cities[0];
let currentWeatherCode = null;
let selectedTimeZone = "Asia/Tehran";

// تشخیص تم روز و شب
function getTheme(hour) {

  if (hour >= 6 && hour < 18) {
    return "day";
  } else {
    return "night";
  }

}
// اعمال تم روز و شب
function applyTheme(hour) {

  const isNight = getTheme(hour) === "night";

  if (isNight) {
    document.body.classList.add("night");
  } else {
    document.body.classList.remove("night");
  }

  if (currentWeatherCode !== null &&
      weatherIcon.style.visibility === "visible") {

    const info = getWeatherInfo(currentWeatherCode, isNight);

    weatherIcon.src = info.icon;
    weatherIcon.alt = info.description;
    description.textContent = info.description;

  }

}


// به‌روزرسانی تاریخ و تم بر اساس منطقه زمانی شهر
function updateDateAndTheme() {

  const now = new Date();

  // دریافت ساعت محلی شهر انتخاب‌شده
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: selectedTimeZone,
      hour: "2-digit",
      hourCycle: "h23"
    }).format(now)
  );

  // اعمال تم روز و شب
  applyTheme(hour);

  // نمایش تاریخ شمسی شهر انتخاب‌شده
  document.querySelector(".date").textContent =
    new Intl.DateTimeFormat("fa-IR", {
      calendar: "persian",
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: selectedTimeZone
    }).format(now);

}

// تبدیل دما به عدد فارسی
 function formatTemperature(value) {
   return new Intl.NumberFormat("fa-IR", {
     minimumFractionDigits: 1,
     maximumFractionDigits: 20
   }).format(value === 0 ? 0 : value);
}


// تبدیل تاریخ به نام روز فارسی
function getPersianDay(dateString) {

  const date = new Date(dateString + "T12:00:00");

  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long"
  }).format(date);

}


// نمایش Loading
function showLoading() {

  loadingScreen.hidden = false;

  document.body.classList.add("is-loading");

  temperature.textContent = "...";

  description.textContent = "در حال دریافت اطلاعات آب‌وهوا...";

  min.textContent = "--";

  max.textContent = "--";

  weatherIcon.style.visibility = "hidden";

  forecastList.textContent = "در حال دریافت پیش‌بینی...";

}


// مخفی کردن Loading
function hideLoading() {

  loadingScreen.hidden = true;

  document.body.classList.remove("is-loading");

}


// نمایش خطا
function showError() {

  temperature.textContent = "--";

  description.textContent = navigator.onLine
    ? "دریافت اطلاعات آب‌وهوا ناموفق بود"
    : "اتصال اینترنت قطع است";

  min.textContent = "--";

  max.textContent = "--";

  weatherIcon.style.visibility = "hidden";

  forecastList.textContent = "دریافت پیش‌بینی ناموفق بود.";

}


// نمایش آب‌وهوای فعلی
function renderCurrent(weatherData) {

  temperature.textContent =
    formatTemperature(weatherData.temperature) + "°";

  description.textContent = weatherData.description;

  min.textContent =
    formatTemperature(weatherData.min) + "°";

  max.textContent =
    formatTemperature(weatherData.max) + "°";

  weatherIcon.src = weatherData.icon;

  weatherIcon.alt = weatherData.description;

  weatherIcon.style.visibility = "visible";

}


// نمایش پیش‌بینی شش روز آینده
function renderForecast(forecastDays) {
 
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
    max.textContent =
    formatTemperature(forecast.max) + "° حداکثر";

    const min = document.createElement("span");
    min.className = "forecast-min";
    min.textContent =
    formatTemperature(forecast.min) + "° حداقل";

    forecastRow.appendChild(day);
    forecastRow.appendChild(icon);
    forecastRow.appendChild(max);
    forecastRow.appendChild(min);

    forecastList.appendChild(forecastRow);

  }

}


// دریافت و نمایش اطلاعات واقعی شهر
async function renderCity(city) {

  selectedCity = city;
  localStorage.setItem("selectedCity", city.name);

  console.log("شهر انتخاب‌شده:", city.name);

  console.log("مختصات:", city.latitude, city.longitude);

  cityInput.value = city.name;

  showLoading();

  try {

    // دریافت اطلاعات آب‌وهوا با مختصات شهر
    const data = await getWeatherData(
      city.latitude,
      city.longitude
    );

    console.log("اطلاعات آب‌وهوا دریافت شد:", data);


    // دریافت منطقه زمانی شهر از API
selectedTimeZone = data.timezone || "Asia/Tehran";

// دریافت کد آب‌وهوای فعلی
currentWeatherCode = data.current.weather_code;

// به‌روزرسانی تاریخ و تم بر اساس ساعت شهر
updateDateAndTheme();

const currentInfo = getWeatherInfo(
  currentWeatherCode,
  document.body.classList.contains("night")
);


    // نمایش آب‌وهوای فعلی
    renderCurrent({

      temperature: data.current.temperature_2m,

      description: currentInfo.description,

      min: data.daily.temperature_2m_min[0],

      max: data.daily.temperature_2m_max[0],

      icon: currentInfo.icon

    });


    // ساخت پیش‌بینی شش روز آینده
    const forecastDays = data.daily.time.slice(1, 7).map((date, index) => {

      const dayIndex = index + 1;

      const weatherInfo = getWeatherInfo(
        data.daily.weather_code[dayIndex]
      );

      return {

        day: getPersianDay(date),

        icon: weatherInfo.icon,

        min: data.daily.temperature_2m_min[dayIndex],

        max: data.daily.temperature_2m_max[dayIndex]

      };

    });


    // نمایش پیش‌بینی روزهای آینده
    renderForecast(forecastDays);

  }

  catch (error) {

    console.error("خطا:", error);

    showError();

  }

  finally {

    // پایان Loading در هر شرایطی
    hideLoading();

  }

}


// بستن فهرست شهرها
function closeCities() {

  citySuggestions.hidden = true;

  document.body.classList.remove("search-open");

  cityInput.value = selectedCity.name;
  cityInput.placeholder = "نام شهر";

  searchClear.hidden = true;

  if (window.innerWidth <= 600) {
    cityInput.blur();
  }

}

// نمایش پیشنهاد شهرها
function showCities(searchText) {

  citySuggestions.textContent = "";

  document.body.classList.add("search-open");

  searchClear.hidden = searchText === "";

if (window.innerWidth <= 600 && searchText === "") {
  citySuggestions.hidden = true;
  return;
}

  for (const city of cities) {

    if (city.name.includes(searchText)) {

      const option = document.createElement("button");

      option.type = "button";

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

  if (citySuggestions.children.length === 0) {
  const noResult = document.createElement("p");

  noResult.className = "no-result";
  noResult.textContent = "شهری پیدا نشد";

  citySuggestions.appendChild(noResult);
}

citySuggestions.hidden = false;

}


// باز کردن فهرست با کلیک
cityInput.addEventListener("click", function() {

  if (!document.body.classList.contains("search-open")) {

    if (window.innerWidth <= 600) {
      cityInput.value = "";
      cityInput.placeholder = "جست‌وجوی شهر";
    } else {
      cityInput.select();
    }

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


// بررسی اتصال مجدد اینترنت
window.addEventListener("online", function() {

  renderCity(selectedCity);

});


// نمایش پیام هنگام قطع اینترنت
window.addEventListener("offline", function() {

  showError();

  hideLoading();

});

// دکمه بازگشت
searchBack.addEventListener("click", function() {
  closeCities();
});

// دکمه پاک کردن جست‌وجو
searchClear.addEventListener("click", function() {

  cityInput.value = "";
  showCities("");
  cityInput.focus();

});

// دریافت اولیه آب‌وهوای تهران
renderCity(selectedCity);

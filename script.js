const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_video = document.getElementById('bgVideo');
const video_source = weather_video.querySelector("source");
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind');
const pressure = document.getElementById('pressure');
const feels_like = document.getElementById('feels-like');
const container = document.querySelector('.today-forecast');

const location_not_found = document.querySelector('.location-not-found');

const weather_body = document.querySelector('.weather-body');


async function checkWeather(city) {
  const api_key = "cc0288325265c92eabf9cef3f74428c5";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;


  // const response = await fetch(`${url}`);
  // const weather_data = await response.json();
  const weather_data = await fetch(`${url}`).then(response => response.json());
  console.log(weather_data);



  if (weather_data.cod === `404`) {
    location_not_found.style.display = "flex";
    weather_video.style.display = "none"
    weather_body.style.display = "none";
    console.log("error");
    return;
  }

  // console.log(weather_data);

  // console.log("run");
  location_not_found.style.display = "none";
  weather_body.style.display = "flex";
  weather_video.style.display = "flex";
  temperature.innerHTML = `${Math.round(weather_data.main.temp)}<sup>°C</sup>`;
  description.innerHTML = `${weather_data.weather[0].description}`;

  humidity.innerHTML = `${weather_data.main.humidity}%`;
  wind_speed.innerHTML = `${weather_data.wind.speed} Km/H`;
  pressure.innerHTML = `${weather_data.main.pressure.toLocaleString('en-IN')} hPa`;
  feels_like.innerHTML = `${Math.round(weather_data.main.feels_like)}<sup>°C</sup>`;

  const condition = weather_data.weather[0].main;
  const sunrise = weather_data.sys.sunrise * 1000;
  const sunset = weather_data.sys.sunset * 1000;
  const currentTime = weather_data.dt * 1000;
  let isDay = currentTime >= sunrise && currentTime < sunset;

  if (video_source) {
    switch (condition) {
      case 'Clouds':
        if (isDay) {
          video_source.src = "video/clouds2.mp4";
          weather_body.style.color = "white";
        } else {
          video_source.src = "video/cloudy.mp4";
        }
        break;
      case 'Clear':
        if (isDay) {
          video_source.src = "video/clear-day.mp4";
          weather_body.style.color = "white";
        } else {
          video_source.src = "video/clear-night.mp4";
        }
        break;
      case 'Rain':
        video_source.src = "video/heavy-rain.mp4";
        break;
      case 'Mist':
        video_source.src = "video/mist.mp4";
        break;
      case 'Snow':
        video_source.src = "video/snow.mp4";
        break;
      case 'Thunderstorm':
        video_source.src = "video/strom.mp4";
        break;
    }

    // console.log("Now playing", video_source.src);
    weather_video.load();
    weather_video.play();
  }

  const forecast_url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${api_key}&units=metric`;

  const forecast_response = await fetch(forecast_url);
  const forecast_data = await forecast_response.json();
  const next12 = forecast_data.list.slice(0, 10);
  // console.log(next12);

  container.innerHTML = " ";

  const icon_now = weather_data.weather[0].icon;
  // var iconUrl_now = "https://openweathermap.org/img/wn/" + icon_now + ".png";

  const image_now = document.createElement("img");

  switch (weather_data.weather[0].main) {
    case 'Clouds':
      image_now.src = "images/cloudy-sun.png";
      break;
    case 'Clear':
      if (icon_now.includes("d")) {
        image_now.src = "images/sunny.png";
      } else {
        image_now.src = "images/moon.png"
      }
      break;
    case 'Rain':
      image_now.src = "images/light-rain.png";
      break;
    case 'Mist':
      image_now.src = "images/mist.png";
      break;
    case 'Snow':
      image_now.src = "images/snow.png";
      break;
    case 'Thunderstorm':
      image_now.src = "images/storm.png";
      break;
  }

  const temp_now = `${Math.round(weather_data.main.temp)}`;

  const time_now = document.createElement("h5");
  time_now.textContent = "Now";
  const temp4 = document.createElement("h3");
  temp4.innerHTML = `${temp_now}<sup>°C</sup>`;
  // image_now.src = iconUrl_now;

  const card = document.createElement("div");
  card.className = "forecast-detail";

  card.appendChild(time_now);
  card.appendChild(image_now);
  card.appendChild(temp4);

  container.appendChild(card);

  for (i = 2; i < next12.length; i++) {

    const date = new Date(next12[i].dt_txt);
    var hours = date.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const time = `${hours}:00 ${ampm}`;

    const temp = Math.round(next12[i].main.temp);
    console.log(next12[i]);

    const icon = next12[i].weather[0].icon;
    console.log(icon);
    // const iconUrl = "https://openweathermap.org/img/wn/" + icon + ".png";

    const card = document.createElement("div");
    card.className = "forecast-detail";

    const time1 = document.createElement("h5");
    time1.textContent = time;

    const image = document.createElement("img");
    // image.src = iconUrl;
    // image.alt = "no";

    const condition = next12[i].weather[0].main;
    const sunrise = weather_data.sys.sunrise * 1000;
    const sunset = weather_data.sys.sunset * 1000;
    const currentTime = weather_data.dt * 1000;
    let isDay = currentTime >= sunrise && currentTime < sunset;

    switch (condition) {
      case 'Clouds':
        image.src = "images/cloudy-sun.png";
        break;
      case 'Clear':
        if (icon.includes("d")) {
          image.src = "images/sunny.png";
        } else {
          image.src = "images/moon.png"
        }
        break;
      case 'Rain':
        image.src = "images/rainy-day.png";
        break;
      case 'Mist':
        image.src = "images/mist.png";
        break;
      case 'Snow':
        image.src = "images/snow.png";
        break;
      case 'Thunderstorm':
        image.src = "images/storm.png";
        break;
    }

    const temp1 = document.createElement("h3");
    temp1.innerHTML = `${temp}<sup>°C</sup>`;

    card.appendChild(time1);
    card.appendChild(image);
    card.appendChild(temp1);

    container.appendChild(card);
    // console.log(card);
  }

}

searchBtn.addEventListener('click', () => {
  checkWeather(inputBox.value);
});



// const icon_now = weather_data.weather[0].icon;
// var iconUrl_now = "https://openweathermap.org/img/wn/" + icon_now + ".png";
// const temp_now = `${Math.round(weather_data.main.temp - 273.15)}°C`;

// const time_now = document.createElement("h5");
// time_now.textContent = "Now";
// const temp4 = document.createElement("h3");
// temp4.textContent = temp_now;
// const image_now = document.createElement("img");
// image_now.src = iconUrl_now;

// const card = document.createElement("div");
// card.className = "forecast-detail";

// card.appendChild(time_now);
// card.appendChild(image_now);
// card.appendChild(temp4);

// container.appendChild(card);


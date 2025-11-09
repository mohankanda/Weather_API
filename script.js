let getWeather = async ()=>{
    let input = document.querySelector("#input").value.trim();
    let container = document.querySelector(".container");

    if(input === ""){
        container.textContent = "Please Enter City Name";
        return;
    }

    const apiKey = `d116418c7942bb58a1c5c2d08ee04d1f`;

    const url =  `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);
        if(!response.ok){
            throw new Error("City Not Found");
        }

        const data = await response.json();
         container.innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      <p>☁️ Weather: ${data.weather[0].description}</p>
    `;

    container.style.backgroundColor = "grey";
    container.style.width = "300px";
    container.style.margin = " 100px auto";
        container.style.padding = "30px";
        container.style.borderRadius = "20px";
    }
    catch(err){
        container.textContent = "Error: ",err.message;
    }
}

let btn = document.querySelector("#btn");
btn.addEventListener("click",getWeather);
let btn = document.querySelector('button')
let cityname = document.querySelector('#city')
let weather = document.querySelector('#weatherinfo')

btn.addEventListener('click', function(){
    if(!cityname.value){
        alert("please enter a city name")
        return
    }
    weather.innerHTML = "Loading..."
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname.value}&appid=ac493846c466bf8c7d23f27c06d295a5`)
    .then(function(response){
        if(!response.ok) throw new Error("City not found")
        return response.json()
    })
    .then(function(data){
        console.log(data)
        cityname.value = ""
        const temp = Math.round(data.main.temp - 273.15)
        const description = data.weather[0].description
        const humidity = data.main.humidity
        const windSpeed = data.wind.speed
        const weathertype = data.weather[0].main
        const icon = data.weather[0].icon
        const iconURL = `https://openweathermap.org/img/wn/${icon}@2x.png`
        
        weather.innerHTML = `
            <h2>Weather in ${data.name}, ${data.sys.country}</h2>
            <p><strong>Temperature: </strong> ${temp}°C</p>
            <p><strong>Type: </strong> ${weathertype}
            <img src="${iconURL}" alt="${weathertype}" style="width: 20px; height: 20px;" /></p>
            <p><strong>Description: </strong> ${description}</p>
            <p><strong>Humidity: </strong> ${humidity}%</p>
            <p><strong>Wind Speed: </strong> ${windSpeed} m/s</p>
        `
    })
    .catch(function(error){
        weather.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`
        cityname.value = ""
    })
})
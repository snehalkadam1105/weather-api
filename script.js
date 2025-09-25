var city = document .querySelector('#city')
var btnSearch = document .querySelector('#btnSearch')
var weatherType = document.querySelector('#weatherType')
var temprature = document .querySelector('#temprature')
var cityName = document.querySelector('#cityName')
var humidity = document .querySelector('#humidity')
var wind = document.querySelector('#wind')
var loader = document.querySelector('#loader')

loader .style.display = 'none'
weatherType.innerHTML=''
temprature.innerHTML=''
cityName.innerHTML=''
humidity.innerHTML=''
wind.innerHTML=''


btnSearch.addEventListener('click',()=>{
    if(city.value === ''){
        alert('Enter city name...!!')
        return
    }
    loader.style.display='flex'
    setTimeout(async()=>{
        let apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=262cbfc2a61579e096451edf77792a2f`
        const rawRes = await fetch(apiURL)
        const res = await rawRes.json()

        weatherType.innerHTML=res.weather[0].description
        temprature.innerHTML=res.main.temp +" °C"
        humidity.innerHTML=res.main.humidity +" %"
        wind.innerHTML=res.wind.speed+" m/s"
        cityName.innerHTML=res.name

        loader.style.display='none'
        console.log(res)
    },2000)

})
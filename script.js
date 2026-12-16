// ~ Define a function that will fetch the weather data from the Weather API (Open Weather)
// function fetchWeather() {
// ~ // ~ Data returned by getLonAndLat() is asynchronous response data thus need to add an async keyword: function fetchWeather() {} -> async function fetchWeather () {}
async function fetchWeather() {
    // ~ Declare variables that are elements retrieved by their id
    let searchInput = document.getElementById("search").value;
    const weatherDataSection = document.getElementById("weather-data");
    // ~ Change the styling of the weather data to display: block; from display: none; so the fetched data can be seen
    weatherDataSection.style.display = "block";
    // ~ Declare a variable that will house the weather API
    // ~ Replace the API Key with blank strings -> never share API Key
    // const apiKey = "REPLACE WITH YOUR API KEY";
    // const apiKey = "Removed my API Key since commited to GitHub";
    const apiKey = " ";

    // ~ Define a conditional statement that will display a message for an empty string
    if (searchInput == "") {
        weatherDataSection.innerHTML = `
        <sub-section>
            <h2>Empty Input!</h2>
            <p>Please try again with a valid <u>city name</u>.</p>
        </sub-section>
        `;
        return;
    }

    // ~ Define two functions that will help get the weather information
    // ~ Define a function that will get a location's longitude and latitude based on searchInput
    async function getLonAndLat() {
        // ~ Declare country code as an integer which is needed for the GeoCoding API
        // ~ The country code for the US is 1
        const countryCode = 1;

        // ~ Declare a variable for the API endpoint which includes the countryCode and apiKey previously defined
        const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${searchInput.replace(" ", "%20")},${countryCode}&limit=1&appid=${apiKey}`;

        // ~ Declare a variable that will return the longitude and latitude by fetching it from the API
        // ~ Returns a response object from the API
        // ~ Use async/await: await -> prevents the associated async function from continuing until response data is returned from fetch()
        // ~ Then store in response variable
        // ~ If get a bad response then an error message is logged and nothing is returned
        const response = await fetch(geocodeURL);
        if (!response.ok) {
            console.log("Bad response! ", response.status);
            return;
        }

        // ~ Declare a variable to get the actual geocode data in JSON (JavaScript Object Notation).
        // ~ Since data is coming from the response, it is asynchronous thus must use the await keyword
        const data = await response.json();

        // ~ Define conditional statements that will define data
        // ~ If API call is not successful the data array will be empty and an error message will be rendered.
        // ~ Otherwise a JSON Object will be stored as the first element and the else clause will be returned
        if (data.length == 0) {
            console.log("Something went wrong here.");
            weatherDataSection.innerHTML = `
            <sub-section>
                <h2>Invalid Input: "${searchInput}"</h2>
                <p>Please try again with a valid <u>city name</u>.</p>
            </sub-section>
            `;
            return;
        } else {
            return data[0];
        }
    }

    // ~ Define a function that will get current weather data based on those coordinates
    // ~ It accepts a lon & lat param that will be used in the API call for the current weather data. This info comes from the getLonAndLat function
    // ~ Also accepts the cityName as a param
    // ~ Since this function works with fetch response data then will get an async keyword
    async function getWeatherData(lon, lat) {
        // ~ Declare a variable to assign the other OpenWeather API endpoint string
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

        // ~ Declare a variable that is assigned the object returned by the fetch() function passing in the weatherURL
        // ~ Need await keyword for the response and data
        const response = await fetch(weatherURL);
        // ~ Print an error message and return nothing if there is a problem
        // ~ Otherwise press on and make another data object with the JSON object for the current weather data
        if (!response.ok) {
            console.log("Bad response! ", response.status);
            return;
        }

        const data = await response.json();

        // ~ Display the information from the data variable to see what the requested API data is
        // ~ Place the wether info beside the icon (if added) or just display the text
        weatherDataSection.style.display = "flex";

        // ~ .innerHTML -> assign new HTML to the selected element
        // ~Image that represents the current weather
        // ~ For the location/city -> data.name
        // ~ Temperature (measured in Kelvins by default, hence the rounding). -> data.name
        // ~ Brief description of the current weather -> <p>
        // ~ <p><strong>Temperature:</strong> ${Math.round(data.main.temp - 273.15)}&deg;C</p>
        weatherDataSection.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}" width="100" />
        <sub-section>
            <h2>${data.name}</h2>
            <p><strong>Temperature:</strong> ${(Math.round(data.main.temp - 273.15) * 9) / 5 + 32}&deg;F</p>
            <p><strong>Description:</strong> ${data.weather[0].description}</p>
        </sub-section>
        `;
    }

    // ~ Use the functions to finish writing the fetchWeather() function
    // ~ First reset the value of the searchInput to an empty string so that the text input is cleared on the app after searching
    document.getElementById("search").value = "";
    // ~ Declare a variable with the longitude, latitude, and cityName data returned by the getLonAndLat() function
    const geocodeData = await getLonAndLat();
    // ~ Check if geocodeData exists -> so does not crash if not found
    if (!geocodeData) return;
    // ~ Call the getWeatherData() and get the weather data and pass in the city name for display
    await getWeatherData(geocodeData.lon, geocodeData.lat);
    // ~ Data returned by getLonAndLat() is asynchronous response data thus need to add an async keyword: change function fetchWeather() {} -> async function fetchWeather () {}
}

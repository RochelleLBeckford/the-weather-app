<!-- & This creates a banner for the ReadMe -->
<div align="center">
    <img src="img/a-header/cherry-blossom-matcha-sword-maiden.png" alt="Cherry Blossom Matcha Sword Maiden" width="100%" height="415">
</div>

<h1 align="center">🌸 The Weather App 🌸 </h1>

<h2>Practice: Bringing everything together by building a real, working app that fetches live weather data from the internet</h2>

<h3>Understanding JS -> Teaching a webpage to talk to the outside world by asking an AOI for data, waiting patiently for the answer, and displaying it beautifully<h3>

<hr>

<h2 align="center">💫 Overview</h2>

-   [ ] This is where everything I learned finally clicks together. HTML, CSS, and JavaScript were the Trifecta. Arrays, objects, functions, and the DOM were the building blocks. But the <b>Weather App</b> is the first time the page talks to the outside world. Type a city name, hit Search, and JavaScript sends a request across the internet to OpenWeather. The API sends back a bundle of data encompassing a city name, a temperature, a description, an icon. My code wakes up, parses it, and paints it on the screen. No hardcoded data. No fake arrays of quotes. Just live information, pulled fresh every time. It is like teaching the page to ask a question and understand the answer.

<hr>

<h2 align="center">👩🏾‍🎨 Key Design Features</h2>

-   [ ] <b>The Three Languages (Again, but for Real)</b>
    -   [ ] <b>HTML</b> -> the input box, the search button, the empty container waiting to be filled
    -   [ ] <b>CSS</b> -> the Poiret One font, the pink-and-green gradient dividers, the flexbox layout that centers everything
    -   [ ] <b>JavaScript</b> -> the brain: fetch the data, wait for it, and paint the page

-   [ ] <b>APIs (Application Programming Interfaces)</b>
    -   [ ] A URL you can ask for data. Think of it as a vending machine: you put in your request (the URL + your API key), and out comes a JSON object with the info you asked for
    -   [ ] OpenWeather's <b>Geocoding API</b> -> turns a city name into a latitude and longitude
    -   [ ] OpenWeather's <b>Current Weather API</b> -> turns those coordinates into actual weather data

-   [ ] <b>The API Key</b>
    -   [ ] A personal password that identifies me to the API, passed right in the URL as `appid=...`
    -   [ ] Never share it publicly - anyone with the key can use my quota

-   [ ] <b>Two-Step Fetching (City Name -> Weather)</b>
    -   [ ] The weather API does not take a city name directly. So first I ask for the city's <b>coordinates</b>, then I ask those coordinates for the weather
    -   [ ] Two `fetch( )` calls chained one after the other

-   [ ] <b>Async / Await</b>
    -   [ ] The internet is slow compared to my code. `fetch( )` does not return data immediately -> it returns a <b>Promise</b>, a placeholder for "something will arrive soon"
    -   [ ] `async` says "this function will wait for slow things." `await` says "pause right here until the slow thing finishes"

-   [ ] <b>JSON (JavaScript Object Notation)</b>
    -   [ ] The way the API formats its answer -> looks just like a JavaScript object with keys and values
    -   [ ] `await response.json( )` turns the raw response into an actual object I can dig into, like `data.name` or `data.main.temp`

-   [ ] <b>Error Handling with Conditional Logic</b>
    -   [ ] Empty input? Show a friendly "Empty Input!" message
    -   [ ] Bad response from the API? Log the error and stop gracefully
    -   [ ] City not found (empty array)? Show "Invalid Input" with the bad city name

-   [ ] <b>Hiding and Showing Elements with `.style`</b>
    -   [ ] `#weather-data` starts as `display: none` in the HTML
    -   [ ] When data arrives, JavaScript sets `style.display = "flex"` to reveal it

-   [ ] `Hello ${name}` -> a string that can embed values right inside it, so building HTML with dynamic data becomes readable and clean

<hr>

<h2 align="center">✍🏾 Simple Practice: REal-World Thinking to understand how the page fetches and shows live data</h2>

-   [ ] Sending a `fetch( )` is like mailing a letter and not standing by the mailbox. You go do other things, and when the reply arrives, the `await` lets you pick it up.
-   [ ] The API key is like your library card -> the API needs it to know who is asking before handing over the books
-   [ ] Coordinates are the city's "home address" for weather -> cities have names, but weather really cares about latitude and longitude
-   [ ] Two fetches chained is like a scavenger hunt: the first clue tells you where to look, the second clue is the prize
-   [ ] Guarding against an empty input is like a form at the doctor's office: if a field is blank, the receptionist stops you before you get to the exam room
-   [ ] Showing a hidden section is like pulling a curtain back on a stage -> the section was always there, just waiting to be revealed.

<hr>

<h2 align="center">👩🏾‍💻 JavaScript Outline</h2>

-   [ ] <b>Wiring the Button to the Function</b>:
    -   [ ] The HTML button calls `fetchWeather( )` on click -> the entry point to the whole app
    -   [ ] HTML and CSS set the stage; JavaScript handles the rest
    ```html
        <input id="search" type="text" placeholder="Search by city">
        <input id="submit" type="submit" onclick="fetchWeather()" value="Search">
        <sub-section id="weather-data" style="display: none;"></sub-section>
    ```

-   [ ] <b>Grabbing the Input & Revealing the Output</b>:
    -   [ ] Pull the value the user typed with `.value`
    -   [ ] Flip the hidden weather container open with `.style.display
    ```javascript
        let searchInput = document.getElementById("search").value;
        const weatherDataSection = document.getElementById("weather-data");
        weatherDataSection.style.display = "block";
    ```

-   [ ] <b>Guarding Against Empty Input</b>:
    -   [ ] Before calling the API, check if the box is blank and bail early with a friendly message
    ```javascript
        if (searchInput == "") {
            weatherDataSection.innerHTML = `
                <h2>Empty Input!</h2>
                <p>Please try again with a valid <u>city name</u>.</p>
            `;
            return;
        }
    ```

-   [ ] <b>Step 1: City Name -> Coordinates</b>:
    -   [ ] `getLonAndLat( )` hits the Geocoding API and returns a single object with the city's `lon` and `lat`
    -   [ ] `async` + `await` let me write asynchronous code the reads like normal top-to-bottom code
    ```javascript
        async function getLonAndLat( ) {
            const countryCode = 1;
            const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${searchInput.replace(" ", "%20")},${countryCode}&limit=1&appid=${apiKey}`;

            const response = await fetch(geocodeURL);
            if (!response.ok) {
                console.log("Bad response! ", response.status);
                return;
            }

            const data = await response,json();

            if (data.length == 0) {
                weatherDataSection.innerHTML = `
                    <h2>Invalid Input: "${searchInput}"</h2>
                    <p>Please try again with a valid <u>city name</u>.</p>
                `;
                return;
            } else {
                return data[0];
            }
        }
    ```

-   [ ] <b>Step 2: Coordinates -> Weather</b>:
    -   [ ] `getWeatherData(lon, lat)` takes what step one found and asks the Current Weather API for the actual forecast
    -   [ ] The response is dropped into the page using a <b>template literal</b> so the HTML reads almost like plain text
    ```javascript
        async function getWeatherData(lon, lat) {
            const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

            const response = await fetch(weatherURL);
            if (!response.ok) {
                console.log("Bad response! ", response.status);
                return;
            }

            const data = await response.json( );

            weatherDataSection.style.display = "flex";
            weatherDataSection.innerHTML = `
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}" width="100"/>
                <sub-section>
                    <h2>${data.name}</h2>
                    <p><strong>Temperature:</strong> ${(Math.round(data.main.temp - 273.15) * 9) / 5 + 32}&deg;F</p>
                    <p><strong>Description:</strong> ${data.weather[0].description}</p>
                </sub-section>
            `;
        }
    ```

-   [ ] <b>Putting the Two Steps Together</b>:
    -   [ ] Reset the input box, wait for the coordinates, make sure they exist, then fetch the weather
    -   [ ] Every `await` is a place where the function pauses for the network, then resumes
    ```javascript
        async function fetchWeather () {
            // ~ ... (empty-input guard, reveal container, etc.) ...

            document.getElementById("search").value = "";

            const geocodeData = await getLonAndLat();
            if (!geocodeData) return;

            await getWeatherData(geocodeData.lon, geocodeData.lat);
        }
    ```

-   [ ] <b>Full Flow at a Glance</b>:
    -   [ ] User types a city -> clicks Search -> `fetchWeather( )` runs
    -   [ ] Step 1 fetches coordinates -> Step 2 fetches weather -> HTML is injected -> user sees the result
    -   [ ] If anything goes wrong at any step, a friendly message is shown instead of a blank page

<hr>

<h2 align="center">✨ Encompassed Technologies</h2>

-   [ ] <b>HTML (HyperText Markup Language)</b>:
    -   [ ] The skeleton of the app: the input box, the search button, the empty weather container waiting to be filled.
-   [ ] <b>CSS (Cascading Style Sheets)</b>
    -   [ ] The look: the Poiret One font, the pink-to-green gradient dividers, the flexbox layout, the rounded weather icon, and the transition from `display: none` to `display: flex`.
-   [ ] <b>JavaScript</b>:
    -   [ ] The brain: the logic that guards empty input, calls the APIs, waits for the answers, parses the JSON, and paints the page.
-   [ ] <b>Fetch API</b>:
    -   [ ] The built-in browser tool that lets JavaScript ask a URL for data. Returns a Promise that resolves to the APIs response.
-   [ ] <b>Async / Await</b>:
    -   [ ] The modern syntax that makes asynchronous code read like synchronous code -> pause, wait resume -> without a tangle of callbacks.
-   [ ] <b>Promises</b>:
    -   [ ] The "I owe you" object `fetch()` hands back. It represents a value that will show up later, either successfully or as an error.
-   [ ] <b>JSON (JavaScript Object Notation)</b>:
    -   [ ] The universal data format that APIs speak. Looks just like a JavaScript object, and `.json()` converts the raw response into something JavaScript can dig into.
-   [ ] <b>OpenWeather API</b>:
    -   [ ] An external service with two endpoints used here: the Geocoding API (city name -> coordinates) and the Current Weather API (coordinates -> weather data + icon).
-   [ ] <b>Template Literals</b>:
    -   [ ] Backtick strings with `${}` placeholders, used to build dynamic HTML without messy string concatenation.
-   [ ] <b>Browser Developer Tools</b>:
    -   [ ] The console inside Chrome/Safari/Firefox where I watch the API response debug bad responses, and inspect what `data` actually containers.
-   [ ] <b>VS Code</b>:
    -   [ ] My coding sanctuary -> where the HTML, CSS, and JS files live side by side with an integrated terminal and syntax highlighting.
-   [ ] <b>Terminal / Command Line</b>:
    -   [ ] The space to serve the files locally and watch console logs during development.

<hr>

-   [ ] Link to visit the live Weather App:
    -   [ ] <a href="https://rlb-the-weather-app.netlify.app/" target="_blank">🌸 The Weather App 🌸</a>

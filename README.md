# 🌤️ Ego Weather

A lightweight, responsive weather application built with **HTML, CSS,
and JavaScript**. Search for a city and view its current weather
conditions using the [WeatherAPI](https://www.weatherapi.com/).

🔗 **Live Demo:** https://egomortemofficial.github.io/weatherapp/

> **Access note:** Depending on your network or region, the WeatherAPI
> service may not be reachable without a VPN. If weather data does not
> load, try enabling a VPN and searching again.

------------------------------------------------------------------------

## ✨ Features

-   Search for a city by name.
-   Display the current temperature in Celsius.
-   Show the city and country.
-   Display the current weather condition icon.
-   Show feels-like temperature, humidity, wind speed, and atmospheric
    pressure.
-   Responsive layout for desktop and mobile screens.
-   Glass-inspired interface with a dark blue color palette.

## 🛠️ Built With

-   **HTML5** --- page structure
-   **CSS3** --- styling and responsive layout
-   **JavaScript (ES6+)** --- API requests and page updates
-   **WeatherAPI** --- current weather data

## 🚀 Run Locally

1.  Clone this repository:

    ``` bash
    git clone https://github.com/egomortemofficial/weatherapp.git
    ```

2.  Open the project folder:

    ``` bash
    cd weatherapp
    ```

3.  Open `index.html` in your browser, or use the **Live Server**
    extension in Visual Studio Code.

## 🔑 API Configuration

This project uses the WeatherAPI current weather endpoint.

1.  Create an account at [WeatherAPI](https://www.weatherapi.com/).

2.  Get an API key from your account dashboard.

3.  Open `script.js` and set your key:

    ``` javascript
    const apiKey = "YOUR_API_KEY";
    ```

### Security Notice

This project is a front-end learning project. An API key placed in
client-side JavaScript is visible to anyone who can access the website
or repository.

**Do not use a private or sensitive API key in a public front-end
repository.** If the key has already been published, regenerate it in
your WeatherAPI account. For a production application, send API requests
through a backend so the key can be stored securely.

## 📁 Project Structure

``` text
weatherapp/
├── index.html
├── style.css
├── script.js
└── og-image.png
```

`og-image.png` is the social sharing preview image, if you have added it
to the repository.

## 🌐 Deployment

This project can be hosted for free with **GitHub Pages**:

1.  Open the repository's **Settings**.
2.  Select **Pages**.
3.  Under **Build and deployment**, choose **Deploy from a branch**.
4.  Select the `main` branch and `/ (root)` folder.
5.  Save the settings.

GitHub Pages will publish the site at:

https://egomortemofficial.github.io/weatherapp/

## 📌 About

Ego Weather is a small practice project created to learn and apply
front-end development concepts, especially working with APIs, handling
JSON responses, and updating the DOM with JavaScript.

------------------------------------------------------------------------

Made with ☕ by **Ego**

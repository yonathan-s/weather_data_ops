async function loadWeather() {
    try{
        const res = await fetch('/api/weather')
        const weather = await res.json()

        document.getElementById('weather').innerHTML = `
            <h2> ${weather.name} </h2>
            <p>Temperature: ${weather.main.temp}°C</p> 
            <p>Condition: ${weather.weather[0].description}</p>      
        `

    } catch(err){
        document.getElementById('weather').innerHTML = '<p>Weather could not be loaded</p>'
        console.log(`Error: ${err}`);
    }
}

async function loadChart() {
    try{
        const res = await fetch('/api/weather-log')
        const { timestamps, temps} = await res.json()

        const trace = {
            x: timestamps,
            y: temps,
            type: 'scatter',
            mode: 'lines+markers',
            //line: { color: purple }
        }

        const layout = {
            title: 'Temperature over time',
            xaxis: { title: 'Date', type: 'date'},
            yaxis: { title: `Temperature °C`},
            legend: { orientation: 'h', x: 0, y: 1.1}
        }
        Plotly.newPlot('chart', [trace], layout)
    } catch (err) {
        console.log('Error: ${err}');
    }
}

loadWeather()
loadChart()
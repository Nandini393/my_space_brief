Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJhOTYxZTA2Yy1jMzI0LTRlMWUtODZkMS0wOGRkZjY0Yzg0NWIiLCJpZCI6MzM2NDg1LCJpYXQiOjE3NTY0NTQzMDV9.NcfikQo2hC8rwYotwH1Uz3KfwonyXuIIkOsPnGvhZGI';
const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain(),
    });
const getSummaryButton = document.getElementById('get-summary');

const ISSPositions = []

// Getting daily data from NASA API and ISS location
// Getting daily APOD
function fetchDailyData(){

    fetch('https://api.nasa.gov/planetary/apod?api_key=MXoJEJq1EtLQ1GaoC6rbezfnRrYheV9Bj2c1AuT9')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById('apod-image').src = data.url;
            document.getElementById('apod-description').innerText = data.explanation;
        })
        .catch(error => console.error('Error fetching APOD:', error));

    fetch('http://api.open-notify.org/iss-now.json')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById('iss-latitude').innerText = data.iss_position.latitude;
            document.getElementById('iss-longitude').innerText = data.iss_position.longitude;
            
            viewer.camera.setView({
                destination: Cesium.Cartesian3.fromDegrees(
                    data.iss_position.longitude,
                    data.iss_position.latitude,
                    20000000
                ),
                orientation: {
                    heading: Cesium.Math.toRadians(0.0),
                    pitch: Cesium.Math.toRadians(-90.0),
                    roll: Cesium.Math.toRadians(0.0)
                }
            });
        })
        .catch(error => console.error('Error fetching ISS location:', error));

}

function getISSDetails(){
    fetch('http://api.open-notify.org/iss-now.json')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById('iss-latitude').innerText = data.iss_position.latitude;
            document.getElementById('iss-longitude').innerText = data.iss_position.longitude;

            if (ISSPositions.length > 360) {
                ISSPositions.pop();
            }

            ISSPositions.unshift({lat: data.iss_position.latitude, lng: data.iss_position.longitude});
            viewer.entities.removeAll();

            for (let i = 0; i < ISSPositions.length; i++) {
                const pos = ISSPositions[i];
                const opacity = (ISSPositions.length - i) / ISSPositions.length;
                viewer.entities.add({
                    position: Cesium.Cartesian3.fromDegrees(pos.lng, pos.lat),
                    point: {
                        pixelSize: 5,
                        color: Cesium.Color.RED.withAlpha(opacity),
                    },
                });
            }

        })
        .catch(error => console.error('Error fetching ISS location:', error));
        
}


const ISSIntervalID = setInterval(getISSDetails, 5000);

function handleClick() {
   console.log('Button clicked');

}

getSummaryButton.addEventListener('click', handleClick);

document.addEventListener('DOMContentLoaded', fetchDailyData);


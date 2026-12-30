/*const map = L.map('map').setView([28.3, 84], 7);

L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  {
    maxZoom: 19
  }
).addTo(map);

// Tourist data
const touristData = {
  "Kathmandu": 500,
  "Lalitpur": 420,
  "Bhaktapur": 380,
  "Kaski": 470,
  "Chitwan": 450,
  "Mustang": 430,
  "Solukhumbu": 480
  // ... add all remaining districts
};

function getColor(d) {
  return d > 480 ? '#08306b' :
         d > 450 ? '#2171b5' :
         d > 420 ? '#4292c6' :
         d > 390 ? '#6baed6' :
         d > 350 ? '#9ecae1' :
                   '#c6dbef';
}
function style(feature) {
  return {
    fillColor: getColor(feature.properties.tourists || 0),
    weight: 1,
    opacity: 1,
    color: 'white',
    fillOpacity: 0.8
  };
}

const info = L.control();

info.onAdd = function () {
  this._div = L.DomUtil.create('div', 'info');
  this.update();
  return this._div;
};

info.update = function (props) {
  this._div.innerHTML =
    '<h4>Tourism Information</h4>' +
    (props
      ? '<b>' + props.DISTRICT + '</b><br>Tourists: ' + props.tourists
      : 'Hover over a district');
};

info.addTo(map);

function highlightFeature(e) {
  let layer = e.target;

  layer.setStyle({
    weight: 3,
    color: '#666',
    fillOpacity: 0.9
  });

  info.update(layer.feature.properties);
}

function resetHighlight(e) {
  geojson.resetStyle(e.target);
  info.update();
}

function zoomToFeature(e) {
  map.fitBounds(e.target.getBounds());
}

function onEachFeature(feature, layer) {
  layer.on({
    mouseover: highlightFeature,
    mouseout: resetHighlight,
    click: zoomToFeature
  });
}

let geojson;

fetch('data/tourism.geojson')
  .then(response => response.json())
  .then(data => {

    // Add tourists to each district
    data.features.forEach(feature => {
      const district = feature.properties.DISTRICT;
      feature.properties.tourists = touristData[district] || 0;
    });

    geojson = L.geoJson(data, {
      style: style,
      onEachFeature: onEachFeature
    }).addTo(map);
  });
  */

// ==========================================
// LEAFLET MAP
// ==========================================
//another comment
/*const map = L.map("map", {
    zoomControl: true
}).setView([28.3949, 84.1240], 7);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap Contributors",
        maxZoom: 18
    }
).addTo(map);

let districtLayer;

// ==========================================
// CHOROPLETH COLOR SCALE
// ==========================================

function getColor(value) {
    return value > 550 ? "#084081" :
           value > 500 ? "#0868ac" :
           value > 450 ? "#2b8cbe" :
           value > 400 ? "#4eb3d3" :
           value > 300 ? "#7bccc4" :
           value > 200 ? "#a8ddb5" :
                         "#ccebc5";
}

// ==========================================
// DISTRICT STYLE
// ==========================================

function style(feature) {

    const tourists =
        Number(feature.properties.tourists) || 0;

    return {
        fillColor: getColor(tourists),
        weight: 1,
        opacity: 1,
        color: "#ffffff",
        dashArray: "",
        fillOpacity: 0.8
    };
}

// ==========================================
// INFO CONTROL
// ==========================================

const info = L.control();

info.onAdd = function () {

    this._div = L.DomUtil.create(
        "div",
        "info"
    );

    this.update();

    return this._div;
};

info.update = function (props) {

    this._div.innerHTML =
        "<h4>Tourist Density by District</h4>" +
        (props
            ? `
              <b>${props.DISTRICT}</b><br>
              Tourists: ${props.tourists}
            `
            : "Hover over a district");
};

info.addTo(map);

// ==========================================
// HIGHLIGHT
// ==========================================

function highlightFeature(e) {

    const layer = e.target;

    layer.setStyle({
        weight: 3,
        color: "#333",
        fillOpacity: 1
    });

    layer.bringToFront();

    info.update(layer.feature.properties);
}

function resetHighlight(e) {

    districtLayer.resetStyle(
        e.target
    );

    info.update();
}

function zoomToFeature(e) {

    map.fitBounds(
        e.target.getBounds()
    );
}

function onEachFeature(feature, layer) {

    layer.bindTooltip(
        `
        <b>${feature.properties.DISTRICT}</b>
        <br>
        Tourists:
        ${feature.properties.tourists}
        `,
        {
            sticky: true
        }
    );

    layer.on({
        mouseover: highlightFeature,
        mouseout: resetHighlight,
        click: zoomToFeature
    });
}

// ==========================================
// LEGEND
// ==========================================

const legend = L.control({
    position: "bottomright"
});

legend.onAdd = function () {

    const div =
        L.DomUtil.create(
            "div",
            "info legend"
        );

    const grades = [
        100,
        200,
        300,
        400,
        450,
        500,
        550
    ];

    for (
        let i = 0;
        i < grades.length;
        i++
    ) {

        div.innerHTML +=
            `
            <div>
                <i
                    style="
                    background:${getColor(
                        grades[i] + 1
                    )};
                    width:18px;
                    height:18px;
                    float:left;
                    margin-right:8px;
                    opacity:0.8;
                    ">
                </i>
                ${grades[i]}
                ${
                    grades[i + 1]
                    ? "&ndash;" +
                      grades[i + 1]
                    : "+"
                }
            </div>
            `;
    }

    return div;
};

legend.addTo(map);

// ==========================================
// LOAD TOURISM GEOJSON
// ==========================================

fetch("./nepal_districts.geojson")
    .then(response => {

        if (!response.ok) {
            throw new Error(
                "Unable to load GeoJSON"
            );
        }

        return response.json();
    })
    .then(data => {

        console.log(
            "GeoJSON Type:",
            data.type
        );

        console.log(
            "Features:",
            data.features.length
        );

        districtLayer =
            L.geoJSON(data, {

                style: style,

                onEachFeature:
                    onEachFeature

            }).addTo(map);

        map.fitBounds(
            districtLayer.getBounds()
        );
    })
    .catch(error => {

        console.error(
            "GeoJSON Error:",
            error
        );
    });
*/
// =========================================
// INITIALIZE MAP
// =========================================

const map = L.map("map", {
    zoomControl: true
}).setView([28.3949, 84.1240], 7);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap Contributors",
        maxZoom: 18
    }
).addTo(map);

let districtLayer;

// =========================================
// CHOROPLETH COLOR SCALE
// =========================================

function getColor(d) {

    return d > 450 ? "#800026" :
           d > 400 ? "#BD0026" :
           d > 350 ? "#E31A1C" :
           d > 300 ? "#FC4E2A" :
           d > 250 ? "#FD8D3C" :
           d > 200 ? "#FEB24C" :
                     "#FED976";
}

// =========================================
// DISTRICT STYLE
// =========================================

function style(feature) {

    return {
        fillColor: getColor(
            feature.properties.tourists
        ),
        weight: 1,
        opacity: 1,
        color: "white",
        dashArray: "",
        fillOpacity: 0.8
    };
}

// =========================================
// INFO CONTROL
// =========================================

const info = L.control();

info.onAdd = function () {

    this._div = L.DomUtil.create(
        "div",
        "info"
    );

    this.update();

    return this._div;
};

info.update = function (props) {

    this._div.innerHTML =
        "<h4>Tourist Density Index</h4>" +

        (props ?

            `
            <b>${props.DISTRICT}</b><br>
            Tourism Index: ${props.tourists}
            `

            :

            "Hover over a district");
};

info.addTo(map);

// =========================================
// HIGHLIGHT FEATURE
// =========================================

function highlightFeature(e) {

    const layer = e.target;

    layer.setStyle({
        weight: 3,
        color: "#333",
        dashArray: "",
        fillOpacity: 1
    });

    layer.bringToFront();

    info.update(
        layer.feature.properties
    );
}

// =========================================
// RESET HIGHLIGHT
// =========================================

function resetHighlight(e) {

    districtLayer.resetStyle(
        e.target
    );

    info.update();
}

// =========================================
// ZOOM TO DISTRICT
// =========================================

function zoomToFeature(e) {

    map.fitBounds(
        e.target.getBounds()
    );
}

// =========================================
// INTERACTION
// =========================================

function onEachFeature(
    feature,
    layer
) {

    layer.bindTooltip(

        `
        <b>${feature.properties.DISTRICT}</b>
        <br>
        Tourism Index:
        ${feature.properties.tourists}
        `,
        {
            sticky: true
        }
    );

    layer.on({
        mouseover: highlightFeature,
        mouseout: resetHighlight,
        click: zoomToFeature
    });
}

// =========================================
// LEGEND
// =========================================

const legend = L.control({
    position: "bottomright"
});

legend.onAdd = function () {

    const div = L.DomUtil.create(
        "div",
        "legend"
    );

    const grades = [
        0,
        200,
        250,
        300,
        350,
        400,
        450
    ];

    for (
        let i = 0;
        i < grades.length;
        i++
    ) {

        div.innerHTML +=

            `
            <div>
                <i style="
                    background:
                    ${getColor(
                        grades[i] + 1
                    )};
                ">
                </i>

                ${grades[i]}
                ${grades[i + 1]
                    ? "&ndash;" +
                      grades[i + 1]
                    : "+"
                }
            </div>
            `;
    }

    return div;
};

legend.addTo(map);

// =========================================
// LOAD GEOJSON
// =========================================

fetch(
    "./nepal_districts_tourism.geojson"
)
.then(response => {

    if (!response.ok) {

        throw new Error(
            "GeoJSON not found"
        );
    }

    return response.json();
})
.then(data => {

    console.log(
        "Districts Loaded:",
        data.features.length
    );

    districtLayer =

        L.geoJSON(data, {

            style: style,

            onEachFeature:
                onEachFeature

        }).addTo(map);

    map.fitBounds(
        districtLayer.getBounds()
    );

    updateDashboard(data);
})
.catch(error => {

    console.error(
        "GeoJSON Error:",
        error
    );
});

// =========================================
// DASHBOARD STATS
// =========================================

function updateDashboard(data) {

    let maxTourism = 0;

    let maxDistrict = "";

    let total = 0;

    data.features.forEach(
        feature => {

            const value =
                Number(
                    feature.properties.tourists
                ) || 0;

            total += value;

            if (
                value > maxTourism
            ) {

                maxTourism = value;

                maxDistrict =
                    feature.properties.DISTRICT;
            }
        }
    );

    const average = Math.round(
        total /
        data.features.length
    );

    const maxDistrictElement =
        document.getElementById(
            "maxDistrict"
        );

    if (
        maxDistrictElement
    ) {

        maxDistrictElement.innerHTML =
            maxDistrict;
    }

    const avgTourismElement =
        document.getElementById(
            "avgTourism"
        );

    if (
        avgTourismElement
    ) {

        avgTourismElement.innerHTML =
            average;
    }
}
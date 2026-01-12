var corner1 = L.latLng(-70, -170); // Southwest (minimum latitude and longitude)
var corner2 = L.latLng(75, 190);   // Northeast (maximum latitude and longitude)
mybounds = L.latLngBounds(corner1, corner2);

var map = L.map('map', {
    maxZoom: 5,
    minZoom: 3,
    maxBounds: mybounds
}).setView([0, 0], 3);

L.tileLayer('https://{s}.tile.thunderforest.com/transport-dark/{z}/{x}/{y}{r}.png?apikey={apikey}', {
    attribution: '&copy; <a href="http://www.thunderforest.com/">Thunderforest</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    apikey: '<YourAPIKeyHere>',
}).addTo(map);

// L.rectangle(mybounds, {color: "#ff7800", weight: 2}).addTo(map);
//fetch('https://raw.githubusercontent.com/python-visualization/folium-example-data/main/world_countries.json') // Replace with your file
// fetch('/src/assets/layer.geojson')
//         .then(response => response.json())
//             .then(data => {
//                 // Define a style for the countries (optional)
//                 function style(feature) {
//                     return {
//                         fillColor: '#67a9cf', // Example fill color
//                         weight: 1,          // Border weight
//                         opacity: 1,
//                         color: 'white',     // Border color
//                         fillOpacity: 0.7    // Fill opacity
//                     };
//                 }

//                 // Function to run on each feature (country)
//                 function onEachFeature(feature, layer) {
//                     // Attach a click event listener
//                     layer.on('click', function(e) {
//                         // Get the feature's properties (e.g., country name)
//                         var countryName = feature.properties.name;

//                         // Create a popup
//                         var popup = L.popup()
//                             .setLatLng(e.latlng)  // Position the popup near the click
//                             .setContent("<b>Country:</b> " + countryName)
//                             .openOn(map);
//                     });
//                 }
//                 // Add the GeoJSON layer to the map
//                 L.geoJSON(data, {
//                     style: style,
//                     onEachFeature: onEachFeature
//                 }).addTo(map);
//             })
//             .catch(error => {
//                 console.error('Error loading GeoJSON:', error);
// });

var traditionalIcon = L.icon({
    iconUrl: '/PNG/traditional.png',

    iconSize:     [20, 20], // size of the icon
    iconAnchor:   [10, 10], // point of the icon which will correspond to marker's location
    popupAnchor:  [0, -6] // point from which the popup should open relative to the iconAnchor
});

var rapIcon = L.icon({
    iconUrl: '/PNG/rap.png',

    iconSize:     [20, 20], // size of the icon
    iconAnchor:   [10, 10], // point of the icon which will correspond to marker's location
    popupAnchor:  [0, -6] // point from which the popup should open relative to the iconAnchor
});

var popIcon = L.icon({
    iconUrl: '/PNG/pop.png',

    iconSize:     [20, 20], // size of the icon
    iconAnchor:   [10, 10], // point of the icon which will correspond to marker's location
    popupAnchor:  [7, -8] // point from which the popup should open relative to the iconAnchor
});

var jazzIcon = L.icon({
    iconUrl: '/PNG/jazz.png',

    iconSize:     [20, 20], // size of the icon
    iconAnchor:   [10, 10], // point of the icon which will correspond to marker's location
    popupAnchor:  [-3, -10] // point from which the popup should open relative to the iconAnchor
});

var electroIcon = L.icon({
    iconUrl: '/PNG/electro.png',

    iconSize:     [20, 20], // size of the icon
    iconAnchor:   [10, 10], // point of the icon which will correspond to marker's location
    popupAnchor:  [0, -6] // point from which the popup should open relative to the iconAnchor
});

var classicRockIcon = L.icon({
    iconUrl: '/PNG/classicRock.png',

    iconSize:     [20, 20], // size of the icon
    iconAnchor:   [10, 10], // point of the icon which will correspond to marker's location
    popupAnchor:  [0, -9] // point from which the popup should open relative to the iconAnchor
});

var classicIcon = L.icon({
    iconUrl: '/PNG/classic.png',

    iconSize:     [20, 20], // size of the icon
    iconAnchor:   [10, 10], // point of the icon which will correspond to marker's location
    popupAnchor:  [3, -8] // point from which the popup should open relative to the iconAnchor
});


//markers
L.marker([34.4272, -118.2437], {icon: classicRockIcon}).addTo(map).bindPopup("Song : Thriller<br>by : Michael Jackson<br>released : 30-Nov-1982 in USA");
L.marker([47.6062, -122.3321], {icon: classicRockIcon}).addTo(map).bindPopup("Album : Nevermind<br>by : Nirvana<br>released : 24-Sep-1991 in USA");
L.marker([-33.8688, 151.2093], {icon: classicRockIcon}).addTo(map).bindPopup("Album : Back in Black<br>by : AC/DC<br>released : 25-Jul-1980 in Australia");
L.marker([51.8824, -0.1278], {icon: classicRockIcon}).addTo(map).bindPopup("Album : The Dark Side of the Moon<br>by : Pink Floyd<br>released : 01-Mar-1973 in UK");
L.marker([37.7749, -122.4194], {icon: classicRockIcon}).addTo(map).bindPopup("Album : Rumours<br>by : Fleetwood Mac<br>released : 04-Feb-1977 in USA");
L.marker([51.8824, 0.8722], {icon: classicRockIcon}).addTo(map).bindPopup("Song : Bohemian Rhapsody<br>by : Queen<br>released : 31-Oct-1975 in UK");
L.marker([47.6062, -121.3321], {icon: classicRockIcon}).addTo(map).bindPopup("Song : Smells Like Teen Spirit<br>by : Nirvana<br>released : 10-Sep-1991 in USA");
L.marker([51.8824, -1.1278], {icon: classicRockIcon}).addTo(map).bindPopup("Song : Stairway to Heaven<br>by : Led Zeppelin<br>released : 08-Nov-1971 in UK");
L.marker([34.4272, -117.2437], {icon: classicRockIcon}).addTo(map).bindPopup("Song : Hotel California<br>by : Eagles<br>released : 26-Feb-1977 in USA");
L.marker([51.8824, 1.8722], {icon: classicRockIcon}).addTo(map).bindPopup("Song : Paint It Black<br>by : The Rolling Stones<br>released : 06-May-1966 in UK");
L.marker([40.7128, -74.006], {icon: classicRockIcon}).addTo(map).bindPopup("Song : Born to Run<br>by : Bruce Springsteen<br>released : 25-Aug-1975 in USA");
L.marker([42.3314, -83.0458], {icon: rapIcon}).addTo(map).bindPopup("Album : The Marshall Mathers LP<br>by : Eminem<br>released : 23-May-2000 in USA");
L.marker([34.4272, -119.2437], {icon: rapIcon}).addTo(map).bindPopup("Album : Straight Outta Compton<br>by : N.W.A<br>released : 08-Aug-1988 in USA");
L.marker([34.4272, -116.2437], {icon: rapIcon}).addTo(map).bindPopup("Album : To Pimp a Butterfly<br>by : Kendrick Lamar<br>released : 15-Mar-2015 in USA");
L.marker([42.3314, -82.0458], {icon: rapIcon}).addTo(map).bindPopup("Song : Lose Yourself<br>by : Eminem<br>released : 28-Oct-2002 in USA");
L.marker([29.7604, -95.3698], {icon: rapIcon}).addTo(map).bindPopup("Song : Sicko Mode<br>by : Travis Scott<br>released : 03-Aug-2018 in USA");
L.marker([51.8824, -2.1278], {icon: rapIcon}).addTo(map).bindPopup("Album : Made in the Manor<br>by : Kano<br>released : 11-Mar-2016 in UK");
L.marker([49.2316, 2.3522], {icon: rapIcon}).addTo(map).bindPopup("Album : La Source<br>by : IAM<br>released : 01-Jan-1991 in France");
L.marker([43.6532, -79.3832], {icon: rapIcon}).addTo(map).bindPopup("Song : God's Plan<br>by : Drake<br>released : 19-Jan-2018 in Canada");
L.marker([-34.9285, 138.6007], {icon: rapIcon}).addTo(map).bindPopup("Album : The Calling<br>by : Hilltop Hoods<br>released : 04-Nov-2016 in Australia");
L.marker([35.1495, -90.049], {icon: rapIcon}).addTo(map).bindPopup("Song : Shotta Flow<br>by : NLE Choppa<br>released : 18-Jan-2019 in USA");
L.marker([-26.2041, 28.0473], {icon: rapIcon}).addTo(map).bindPopup("Song : Soweto Blues<br>by : Hip Hop Pantsula<br>released : 15-May-2006 in South Africa");
L.marker([2.0371, 45.3438], {icon: rapIcon}).addTo(map).bindPopup("Song : Mama Africa<br>by : K'naan<br>released : 24-Feb-2009 in Somalia");
L.marker([-26.2041, 29.0473], {icon: rapIcon}).addTo(map).bindPopup("Song : Jerusalema<br>by : Master KG<br>released : 13-Dec-2019 in South Africa");
L.marker([18.2208, -66.5901], {icon: rapIcon}).addTo(map).bindPopup("Song : Latinoamérica<br>by : Calle 13<br>released : 19-Nov-2010 in Puerto Rico");
L.marker([-23.5505, -46.6333], {icon: rapIcon}).addTo(map).bindPopup("Song : Vida Louca<br>by : Racionais MC's<br>released : 23-Sep-2002 in Brazil");
L.marker([18.2208, -65.5901], {icon: rapIcon}).addTo(map).bindPopup("Song : Pa'l Norte<br>by : Calle 13<br>released : 19-Nov-2010 in Puerto Rico");
L.marker([28.6139, 77.209], {icon: rapIcon}).addTo(map).bindPopup("Song : Made in India<br>by : Yo Yo Honey Singh<br>released : 11-Aug-2014 in India");
L.marker([37.5665, 126.978], {icon: rapIcon}).addTo(map).bindPopup("Song : It G Ma<br>by : Keith Ape<br>released : 25-Jan-2015 in South Korea");
L.marker([35.6895, 139.6917], {icon: rapIcon}).addTo(map).bindPopup("Song : Tokyo Drift<br>by : Teriyaki Boyz<br>released : 06-Jun-2006 in Japan");
L.marker([37.7749, -121.4194], {icon: jazzIcon}).addTo(map).bindPopup("Song : Take Five<br>by : Dave Brubeck<br>released : 01-Sep-1959 in USA");
L.marker([40.7128, -73.006], {icon: jazzIcon}).addTo(map).bindPopup("Song : So What<br>by : Miles Davis<br>released : 17-Aug-1959 in USA");
L.marker([34.4272, -120.2437], {icon: jazzIcon}).addTo(map).bindPopup("Song : A Night in Tunisia<br>by : Dizzy Gillespie<br>released : 01-Jan-1942 in USA");
L.marker([41.8781, -87.6298], {icon: jazzIcon}).addTo(map).bindPopup("Song : Watermelon Man<br>by : Herbie Hancock<br>released : 01-Jan-1962 in USA");
L.marker([25.7617, -80.1918], {icon: jazzIcon}).addTo(map).bindPopup("Song : Spain<br>by : Chick Corea<br>released : 01-Jan-1971 in USA");
L.marker([-22.9068, -43.1729], {icon: jazzIcon}).addTo(map).bindPopup("Song : Desafinado<br>by : Antônio Carlos Jobim<br>released : 01-Jan-1958 in Brazil");
L.marker([-23.5505, -45.6333], {icon: jazzIcon}).addTo(map).bindPopup("Song : Mas Que Nada<br>by : Sérgio Mendes<br>released : 01-Jan-1966 in Brazil");
L.marker([41.824, -71.4128], {icon: jazzIcon}).addTo(map).bindPopup("Song : Song for My Father<br>by : Horace Silver<br>released : 01-Jan-1964 in USA");
L.marker([23.1136, -82.3666], {icon: jazzIcon}).addTo(map).bindPopup("Song : Afro Blue<br>by : Mongo Santamaría<br>released : 01-Jan-1959 in Cuba");
L.marker([38.9072, -77.0369], {icon: jazzIcon}).addTo(map).bindPopup("Song : Caravan<br>by : Duke Ellington<br>released : 01-Jan-1936 in USA");
L.marker([35.6895, 140.6917], {icon: jazzIcon}).addTo(map).bindPopup("Song : Sakura<br>by : Sadao Watanabe<br>released : 01-Jan-1971 in Japan");
L.marker([28.6139, 78.209], {icon: jazzIcon}).addTo(map).bindPopup("Song : Jazz in India<br>by : Louiz Banks<br>released : 01-Jan-1980 in India");
L.marker([39.9042, 116.4074], {icon: jazzIcon}).addTo(map).bindPopup("Song : Autumn in Beijing<br>by : Liu Yuan<br>released : 01-Jan-1990 in China");
L.marker([-26.2041, 30.0473], {icon: jazzIcon}).addTo(map).bindPopup("Song : Mama Africa<br>by : Abdullah Ibrahim<br>released : 01-Jan-1982 in South Africa");
L.marker([9.145, 40.4897], {icon: jazzIcon}).addTo(map).bindPopup("Song : Yekermo Sew<br>by : Mulatu Astatke<br>released : 01-Jan-1972 in Ethiopia");
L.marker([-26.2041, 31.0473], {icon: jazzIcon}).addTo(map).bindPopup("Song : African Marketplace<br>by : Abdullah Ibrahim<br>released : 01-Jan-1980 in South Africa");
L.marker([-35.2809, 149.13], {icon: jazzIcon}).addTo(map).bindPopup("Song : Waltzing Matilda<br>by : James Morrison<br>released : 01-Jan-1990 in Australia");
L.marker([-35.2809, 150.13], {icon: jazzIcon}).addTo(map).bindPopup("Song : Pacific Ocean Blue<br>by : James Morrison<br>released : 01-Jan-1990 in Australia");
L.marker([-36.8485, 174.7633], {icon: jazzIcon}).addTo(map).bindPopup("Song : Maori Jazz<br>by : Nathan Haines<br>released : 01-Jan-2000 in New Zealand");
L.marker([49.2316, 3.3522], {icon: jazzIcon}).addTo(map).bindPopup("Song : Petite Fleur<br>by : Sidney Bechet<br>released : 01-Jan-1952 in France");
L.marker([40.8387, -3.7492], {icon: jazzIcon}).addTo(map).bindPopup("Song : Spain<br>by : Chick Corea<br>released : 01-Jan-1971 in Spain");
L.marker([49.2316, 4.3522], {icon: jazzIcon}).addTo(map).bindPopup("Song : Autumn Leaves<br>by : Yves Montand<br>released : 01-Jan-1950 in France");
L.marker([56.1304, -106.3468], {icon: popIcon}).addTo(map).bindPopup("Song : Blinding Lights<br>by : The Weeknd<br>released : 29-Nov-2019 in Canada");
L.marker([55.3781, -3.4359], {icon: popIcon}).addTo(map).bindPopup("Album : Future Nostalgia<br>by : Dua Lipa<br>released : 27-Mar-2020 in UK");
L.marker([35.9078, 127.7669], {icon: popIcon}).addTo(map).bindPopup("Song : Dynamite<br>by : BTS<br>released : 21-Aug-2020 in South Korea");
L.marker([40.8387, -2.7492], {icon: popIcon}).addTo(map).bindPopup("Song : Bailando<br>by : Enrique Iglesias<br>released : 18-Apr-2014 in Spain");
L.marker([55.3781, -2.4359], {icon: popIcon}).addTo(map).bindPopup("Song : Levitating<br>by : Dua Lipa<br>released : 01-Oct-2020 in UK");
L.marker([4.5709, -74.2973], {icon: popIcon}).addTo(map).bindPopup("Song : Waka Waka (This Time for Africa)<br>by : Shakira<br>released : 07-May-2010 in Colombia");
L.marker([-40.9006, 174.8859], {icon: popIcon}).addTo(map).bindPopup("Song : Savage Love<br>by : Jason Derulo & Jawsh 685<br>released : 11-Jun-2020 in New Zealand");
L.marker([18.2208, -64.5901], {icon: popIcon}).addTo(map).bindPopup("Song : Despacito<br>by : Luis Fonsi<br>released : 12-Jan-2017 in Puerto Rico");
L.marker([55.3781, -1.4359], {icon: popIcon}).addTo(map).bindPopup("Song : Shivers<br>by : Ed Sheeran<br>released : 10-Sep-2021 in UK");
L.marker([-30.5595, 22.9375], {icon: popIcon}).addTo(map).bindPopup("Song : Jerusalema<br>by : Master KG<br>released : 13-Dec-2019 in South Africa");
L.marker([37.0902, -95.7129], {icon: popIcon}).addTo(map).bindPopup("Album : Born This Way<br>by : Lady Gaga<br>released : 23-May-2011 in USA");
L.marker([-14.235, -51.9253], {icon: popIcon}).addTo(map).bindPopup("Song : Ai Se Eu Te Pego<br>by : Michel Teló<br>released : 25-Jul-2011 in Brazil");
L.marker([40.0887, -3.7492], {icon: popIcon}).addTo(map).bindPopup("Song : Sofia<br>by : Álvaro Soler<br>released : 15-Apr-2016 in Spain");
L.marker([35.9078, 128.7669], {icon: popIcon}).addTo(map).bindPopup("Song : Gangnam Style<br>by : PSY<br>released : 15-Jul-2012 in South Korea");
L.marker([-14.235, -50.9253], {icon: popIcon}).addTo(map).bindPopup("Song : We Are One (Ole Ola)<br>by : Pitbull ft. Jennifer Lopez & Claudia Leitte<br>released : 08-Apr-2014 in Brazil");
L.marker([40.7128, -72.006], {icon: popIcon}).addTo(map).bindPopup("Album : Like a Virgin<br>by : Madonna<br>released : 12-Nov-1984 in USA");
L.marker([51.8824, 2.8722], {icon: popIcon}).addTo(map).bindPopup("Album : 21<br>by : Adele<br>released : 24-Jan-2011 in UK");
L.marker([51.1324, -0.1278], {icon: popIcon}).addTo(map).bindPopup("Song : Rolling in the Deep<br>by : Adele<br>released : 29-Nov-2010 in UK");
L.marker([33.6772, -118.2437], {icon: popIcon}).addTo(map).bindPopup("Song : Bad Guy<br>by : Billie Eilish<br>released : 29-Mar-2019 in USA");
L.marker([36.1627, -86.7816], {icon: popIcon}).addTo(map).bindPopup("Song : Can't Stop the Feeling!<br>by : Justin Timberlake<br>released : 06-May-2016 in USA");
L.marker([4.711, -74.0721], {icon: popIcon}).addTo(map).bindPopup("Song : La Tortura<br>by : Shakira ft. Alejandro Sanz<br>released : 12-Apr-2005 in Colombia");
L.marker([-35.2809, 151.13], {icon: popIcon}).addTo(map).bindPopup("Song : Chandelier<br>by : Sia<br>released : 17-Mar-2014 in Australia");
L.marker([-36.8485, 175.7633], {icon: popIcon}).addTo(map).bindPopup("Song : Royals<br>by : Lorde<br>released : 08-Jun-2013 in New Zealand");
L.marker([-26.2041, 32.0473], {icon: popIcon}).addTo(map).bindPopup("Song : Waka Waka (This Time for Africa)<br>by : Shakira<br>released : 07-May-2010 in South Africa");
L.marker([13.1939, -59.5432], {icon: popIcon}).addTo(map).bindPopup("Song : Diamonds<br>by : Rihanna<br>released : 27-Sep-2012 in Barbados");
L.marker([4.711, -73.0721], {icon: popIcon}).addTo(map).bindPopup("Song : Hips Don't Lie<br>by : Shakira ft. Wyclef Jean<br>released : 28-Feb-2006 in Colombia");
L.marker([52.52, 13.405], {icon: classicIcon}).addTo(map).bindPopup("Song : Symphony No. 9<br>by : Ludwig van Beethoven<br>released : 07-May-1824 in Germany");
L.marker([41.9028, 12.4964], {icon: classicIcon}).addTo(map).bindPopup("Song : The Four Seasons<br>by : Antonio Vivaldi<br>released : 01-Jan-1723 in Italy");
L.marker([48.2082, 16.3738], {icon: classicIcon}).addTo(map).bindPopup("Song : Eine kleine Nachtmusik<br>by : Wolfgang Amadeus Mozart<br>released : 01-Jan-1787 in Austria");
L.marker([49.2316, 1.3522], {icon: classicIcon}).addTo(map).bindPopup("Song : Clair de Lune<br>by : Claude Debussy<br>released : 01-Jan-1905 in France");
L.marker([51.1324, -1.1278], {icon: classicIcon}).addTo(map).bindPopup("Album : The Planets<br>by : Gustav Holst<br>released : 01-Jan-1918 in UK");
L.marker([55.7558, 37.6173], {icon: classicIcon}).addTo(map).bindPopup("Song : Symphony No. 5<br>by : Dmitri Shostakovich<br>released : 21-Nov-1937 in Russia");
L.marker([38.9072, -76.0369], {icon: classicIcon}).addTo(map).bindPopup("Song : Adagio for Strings<br>by : Samuel Barber<br>released : 01-Jan-1938 in USA");
L.marker([40.0887, -2.7492], {icon: classicIcon}).addTo(map).bindPopup("Song : Carmen Suite<br>by : Georges Bizet<br>released : 01-Jan-1875 in Spain");
L.marker([41.9028, 13.4964], {icon: classicIcon}).addTo(map).bindPopup("Song : Requiem<br>by : Giuseppe Verdi<br>released : 01-Jan-1874 in Italy");
L.marker([55.7558, 38.6173], {icon: classicIcon}).addTo(map).bindPopup("Song : The Rite of Spring<br>by : Igor Stravinsky<br>released : 29-May-1913 in Russia");
L.marker([10.4806, -66.9036], {icon: classicIcon}).addTo(map).bindPopup("Song : Cantata Criolla<br>by : Antonio Estévez<br>released : 01-Jan-1954 in Venezuela");
L.marker([-22.9068, -42.1729], {icon: classicIcon}).addTo(map).bindPopup("Song : Symphony No. 1<br>by : Heitor Villa-Lobos<br>released : 01-Jan-1916 in Brazil");
L.marker([48.2082, 17.3738], {icon: classicIcon}).addTo(map).bindPopup("Song : The Blue Danube<br>by : Johann Strauss II<br>released : 01-Jan-1866 in Austria");
L.marker([35.6895, 141.6917], {icon: classicIcon}).addTo(map).bindPopup("Song : Symphony No. 1<br>by : Isao Tomita<br>released : 01-Jan-1974 in Japan");
L.marker([9.082, 8.6753], {icon: classicIcon}).addTo(map).bindPopup("Song : African Symphony<br>by : Fela Sowande<br>released : 01-Jan-1955 in Nigeria");
L.marker([49.2316, 0.3522], {icon: electroIcon}).addTo(map).bindPopup("Song : Around the World<br>by : Daft Punk<br>released : 07-Apr-1997 in France");
L.marker([43.6532, -78.3832], {icon: electroIcon}).addTo(map).bindPopup("Song : Strobe<br>by : Deadmau5<br>released : 03-Sep-2009 in Canada");
L.marker([-33.8688, 152.2093], {icon: electroIcon}).addTo(map).bindPopup("Song : Titanium<br>by : David Guetta ft. Sia<br>released : 09-Dec-2011 in Australia");
L.marker([59.3293, 18.0686], {icon: electroIcon}).addTo(map).bindPopup("Song : Opus<br>by : Eric Prydz<br>released : 27-Jul-2015 in Sweden");
L.marker([43.6532, -77.3832], {icon: electroIcon}).addTo(map).bindPopup("Song : Ghosts 'n' Stuff<br>by : Deadmau5 ft. Rob Swire<br>released : 27-Oct-2008 in Canada");
L.marker([33.6772, -117.2437], {icon: electroIcon}).addTo(map).bindPopup("Song : Bangarang<br>by : Skrillex<br>released : 23-Dec-2011 in USA");
L.marker([48.4816, 2.3522], {icon: electroIcon}).addTo(map).bindPopup("Song : Harder, Better, Faster, Stronger<br>by : Daft Punk<br>released : 13-Oct-2001 in France");
L.marker([59.3293, 19.0686], {icon: electroIcon}).addTo(map).bindPopup("Song : Levels<br>by : Avicii<br>released : 28-Oct-2011 in Sweden");
L.marker([18.1096, -77.2975], {icon: electroIcon}).addTo(map).bindPopup("Song : Lean On<br>by : Major Lazer & DJ Snake<br>released : 02-Mar-2015 in Jamaica");
L.marker([33.6772, -119.2437], {icon: electroIcon}).addTo(map).bindPopup("Song : I Remember<br>by : Deadmau5 & Kaskade<br>released : 09-Sep-2008 in USA");
L.marker([55.9533, -3.1883], {icon: electroIcon}).addTo(map).bindPopup("Song : My Way<br>by : Calvin Harris<br>released : 16-Sep-2016 in Scotland");
L.marker([-31.9505, 115.8605], {icon: electroIcon}).addTo(map).bindPopup("Song : We No Speak Americano<br>by : Yolanda Be Cool & DCUP<br>released : 27-Feb-2010 in Australia");
L.marker([-23.5505, -44.6333], {icon: electroIcon}).addTo(map).bindPopup("Song : Get Lucky<br>by : Daft Punk ft. Pharrell Williams & Nile Rodgers<br>released : 19-Apr-2013 in Brazil");
L.marker([-25.7479, 28.2293], {icon: electroIcon}).addTo(map).bindPopup("Song : African Scream<br>by : Black Motion<br>released : 10-May-2011 in South Africa");
L.marker([-29.8587, 31.0218], {icon: electroIcon}).addTo(map).bindPopup("Song : Wololo<br>by : Babes Wodumo ft. Mampintsha<br>released : 24-Apr-2016 in South Africa");
L.marker([48.4816, 1.3522], {icon: electroIcon}).addTo(map).bindPopup("Album : Random Access Memories<br>by : Daft Punk<br>released : 17-May-2013 in France");
L.marker([51.1324, 0.8722], {icon: electroIcon}).addTo(map).bindPopup("Song : Windowlicker<br>by : Aphex Twin<br>released : 22-Mar-1999 in UK");
L.marker([60.1699, 24.9384], {icon: electroIcon}).addTo(map).bindPopup("Song : Sandstorm<br>by : Darude<br>released : 26-Oct-1999 in Finland");
L.marker([48.4816, 3.3522], {icon: electroIcon}).addTo(map).bindPopup("Song : One More Time<br>by : Daft Punk<br>released : 13-Nov-2000 in France");
L.marker([59.3293, 20.0686], {icon: electroIcon}).addTo(map).bindPopup("Song : Levels<br>by : Avicii<br>released : 28-Oct-2011 in Sweden");
L.marker([33.6772, -116.2437], {icon: electroIcon}).addTo(map).bindPopup("Song : Scary Monsters and Nice Sprites<br>by : Skrillex<br>released : 22-Oct-2010 in USA");
L.marker([48.4816, 4.3522], {icon: electroIcon}).addTo(map).bindPopup("Song : Alive<br>by : Daft Punk<br>released : 20-Jan-1997 in France");
L.marker([51.1324, -2.1278], {icon: electroIcon}).addTo(map).bindPopup("Song : Breathe<br>by : The Prodigy<br>released : 11-Nov-1996 in UK");
L.marker([52.1326, 5.2913], {icon: electroIcon}).addTo(map).bindPopup("Song : Adagio for Strings<br>by : Tiësto<br>released : 24-May-2004 in Netherlands");
L.marker([51.1324, 1.8722], {icon: electroIcon}).addTo(map).bindPopup("Song : Firestarter<br>by : The Prodigy<br>released : 18-Mar-1996 in UK");
L.marker([59.3293, 21.0686], {icon: electroIcon}).addTo(map).bindPopup("Album : Silent Shout<br>by : The Knife<br>released : 17-Feb-2006 in Sweden");
L.marker([-9.19, -75.0152], {icon: traditionalIcon}).addTo(map).bindPopup("Song : El Condor Pasa<br>by : Los Incas<br>released : 16-May-1905 in Peru");
L.marker([-26.2041, 33.0473], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Mbube<br>by : Solomon Linda<br>released : 22-Apr-1905 in South Africa");
L.marker([23.6978, 120.9605], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Diu Diu Dang A<br>by : Traditional Folk Song<br>released : N/A in Taiwan");
L.marker([35.9078, 129.7669], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Arirang<br>by : Traditional Folk Song<br>released : N/A in South Korea");
L.marker([-25.2744, 133.7751], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Waltzing Matilda<br>by : Traditional Folk Song<br>released : 09-Mar-1905 in Australia");
L.marker([48.4816, 0.3522], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Le Temps des Cerises<br>by : Jean-Baptiste Clément & Antoine Renard<br>released : 08-Feb-1905 in France");
L.marker([-1.2864, 36.8172], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Malaika<br>by : Fadhili William<br>released : 1960s in Kenya");
L.marker([39.9334, 32.8597], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Kâtibim (Üsküdar'a Gider İken)<br>by : Traditional Folk Song<br>released : N/A in Turkey");
L.marker([37.9838, 23.7275], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Zorba’s Dance<br>by : Mikis Theodorakis<br>released : 17-May-1905 in Greece");
L.marker([36.2048, 138.2529], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Sakura Sakura<br>by : Traditional Folk Song<br>released : N/A in Japan");
L.marker([23.6345, -102.5528], {icon: traditionalIcon}).addTo(map).bindPopup("Song : La Llorona<br>by : Chavela Vargas<br>released : 16-Jun-1905 in Mexico");
L.marker([61.9241, 25.7482], {icon: traditionalIcon}).addTo(map).bindPopup("Album : Värttinä<br>by : Värttinä<br>released : 09-Jun-1905 in Finland");
L.marker([31.0461, 34.8516], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Havah Nagilah<br>by : Traditional Folk Song<br>released : N/A in Israel");
L.marker([-13.1339, 27.8493], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Ngoma Buntibe<br>by : Traditional Tonga Musicians<br>released : N/A in Zambia");
L.marker([23.685, 90.3563], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Ami Ko To Premo<br>by : Traditional Baul Song<br>released : N/A in Bangladesh");
L.marker([-26.2041, 34.0473], {icon: traditionalIcon}).addTo(map).bindPopup("Song : The Lion Sleeps Tonight<br>by : Solomon Linda<br>released : 01-Jan-1939 in South Africa");
L.marker([23.1136, -81.3666], {icon: traditionalIcon}).addTo(map).bindPopup("Album : Buena Vista Social Club<br>by : Buena Vista Social Club<br>released : 16-Sep-1997 in Cuba");
L.marker([-1.2921, 36.8219], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Kothbiro<br>by : Ayub Ogada<br>released : 01-Jan-1993 in Kenya");
L.marker([35.6895, 142.6917], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Sakura<br>by : Sadao Watanabe<br>released : 01-Jan-1971 in Japan");
L.marker([28.6139, 79.209], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Dilwale Dulhania Le Jayenge<br>by : Lata Mangeshkar<br>released : 01-Jan-1995 in India");
L.marker([21.3069, -157.8583], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Henehene Kou 'Aka<br>by : Israel Kamakawiwo'ole<br>released : 01-Jan-1993 in USA (Hawaii)");
L.marker([48.4816, 5.3522], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Bamboleo<br>by : Gipsy Kings<br>released : 01-Jan-1987 in France");
L.marker([19.4326, -99.1332], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Cielito Lindo<br>by : Quirino Mendoza y Cortés<br>released : 01-Jan-1882 in Mexico");
L.marker([53.3498, -6.2603], {icon: traditionalIcon}).addTo(map).bindPopup("Album : The Chieftains 4<br>by : The Chieftains<br>released : 01-Jan-1973 in Ireland");
L.marker([51.7199, 94.4381], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Tuvan Internationale<br>by : Huun-Huur-Tu<br>released : 01-Jan-1994 in Russia (Tuva)");
L.marker([12.2383, -1.5616], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Yiri<br>by : Koko<br>released : 01-Jan-2002 in Burkina Faso");
L.marker([-22.9068, -41.1729], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Samba de Janeiro<br>by : Bellini<br>released : 01-Jan-1997 in Brazil");
L.marker([36.1069, -109.5336], {icon: traditionalIcon}).addTo(map).bindPopup("Song : Eagle Dance<br>by : R. Carlos Nakai<br>released : 01-Jan-1983 in USA (Navajo Nation)");
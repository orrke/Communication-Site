const clientId = '<YourSpotifyClientIDHere>';

//rediriger vers la page de connection spotify avec les parameteres nécéssaires
async function redirectToAuthCodeFlow(clientId) {
    const params = new URLSearchParams();
    params.append("client_id", clientId);
    params.append("response_type", "token");
    params.append("redirect_uri", `http://localhost:5500/src/callback.html`);
    params.append("scope", "user-read-playback-state user-modify-playback-state user-read-currently-playing app-remote-control streaming");

    const authUrl = `https://accounts.spotify.com/authorize?${params.toString()}`;
    window.location.href = authUrl;
}

//récupérer le token depuis l'URL de notre site (je crois)
function getAccessTokenFromUrl() {
    const urlParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = urlParams.get('access_token');
    return accessToken;
}

//Mettre les bons liens
window.onload = () => {
    console.log("access token: ", localStorage.getItem('spotifyAccessToken'))
    if (localStorage.getItem('spotifyAccessToken') && localStorage.getItem('spotifyAccessToken') != "null") {
        document.getElementById('tokentext').textContent = "Not ready to play..."
    } else {
        document.getElementById('tokentext').textContent = "Not logged in"
        document.getElementById('songname').textContent = "log in with spotify"
    }

    //de quoi faire un bouton clickable
    document.getElementById('songname').addEventListener('click', function() {
        console.log("uaaaeueuah")
        if (localStorage.getItem('spotifyAccessToken') == "null" || localStorage.getItem('spotifyAccessToken') == null) {
            redirectToAuthCodeFlow(clientId);
        }
    });
}

window.onSpotifyWebPlaybackSDKReady = () => {
    console.log("FOR THE LOVE OF GAAAAAAAAD")

    const token = localStorage.getItem('spotifyAccessToken');

    if (token == null) {
        console.error('Access token not found!');
        return;
    }

    const player = new Spotify.Player({
        name: 'HeaderPlayer',
        getOAuthToken: cb => { cb(token); },
        volume: 0.5
    });

    player.addListener('initialization_error', ({ message }) => { console.error("Initialization error: ", message); });
    player.addListener('authentication_error', ({ message }) => { console.error("Authentication error: ", message); });
    player.addListener('account_error', ({ message}) => { console.error("Account error: ", message); });
    player.addListener('playback_error', ({ message }) => { console.error("Playback error: ", message); });

    player.addListener('ready', ({ device_id }) => {
        console.log('Ready with device ID: ', device_id);
        document.getElementById('tokentext').textContent = "Ready to play!"

        const playButton = document.getElementById("ppbutton");
        const playButtonImg = document.getElementById("ppsvg");
        const prevButton = document.getElementById("prevbutton");
        const nextButton = document.getElementById("nextbutton");

        const songNameText = document.getElementById("songname")
        const artistText = document.getElementById("artist")
        const albumArt = document.getElementById("songart")

        let localDuration = 0;
        let localPosition = 0;
        let progressInterval = null;

        player.addListener('player_state_changed', ({
            position,
            duration,
            paused,
            track_window: { current_track }
        }) => {
            localPosition = position;
            localDuration = duration;
            clearInterval(progressInterval)

            if (paused) {
                playButtonImg.src = "/src/assets/play_arrow_24dp_F24822_FILL0_wght400_GRAD0_opsz24.svg";
            } else {
                document.getElementById('tokentext').textContent = "Now playing:"
                playButtonImg.src = "/src/assets/pause_24dp_F24822_FILL0_wght400_GRAD0_opsz24.svg";
                progressInterval = setInterval(() => {
                    localPosition += 10
                    updateProgressBar(localDuration, localPosition)
                }, 10);
            }


            songNameText.textContent = current_track.name;
            artistText.textContent = current_track.artists[0].name;
            albumArt.src = current_track.album.images[0].url;

            updateProgressBar(localDuration, localPosition)
        })

        try {
            fetch('https://api.spotify.com/v1/me/player/devices', {
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${localStorage.getItem('spotifyAccessToken')}`
                }
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                console.log(data.devices)
                const devices = data.devices;
                webSDKPlayerDevice = devices.find(device => device.name === "HeaderPlayer")
                console.log(webSDKPlayerDevice)
                webPlayerDeviceId = webSDKPlayerDevice.id
            })
        } catch (error) {
            console.error('Error starting playback:', error)
        }


        playButton.onclick = function() {
            player.togglePlay()
        };

        prevButton.onclick = function() {
            player.previousTrack();
        };
            
        nextButton.onclick = function() {
            player.nextTrack();
        };
    });

    player.addListener('not_ready', ({ device_id }) => {
        console.log('Device ID has gone offline', device_id);
        document.getElementById('tokentext').textContent = "Not ready to play..."
    });

    player.connect();

    window.spotifyPlayer = player;
};

const accessToken = localStorage.getItem("spotifyAccessToken")

const requestOptions = {
    method: 'GET',
    headers: {
        'Authorization': `Bearer ${accessToken}`
    },
};

//method to play a single track on the device
async function playTrackOnDevice(trackURI, deviceId) {
    const accessToken = localStorage.getItem('spotifyAccessToken');
    console.log(accessToken)
    console.log(trackURI)
    console.log(deviceId)

    try {
        const response = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                'uris': [trackURI],
                "offset": {
                    "position": 0,
                },
                "position_ms": 0,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Error starting playback:', response.status, errorData);
            throw new Error(`Spotify web API error! Status: ${response.status}, Message: ${errorData?.error?.message || 'Unknown error'}`);
        }

        console.log('Playback started succesfully on device:', deviceId);
    } catch (error) {
        console.error('Error starting playback:', error)
    }
}

window.addEventListener('beforeunload', () => {
    spotifyPlayer.disconnect()
});

function updateProgressBar(duration, position) {
    console.log("Updating progress bar!", duration, position)

    const progressBar = document.getElementById('progress-bar-fill')

    if (duration > 0) {
        progressBar.style.width = `${(position / duration) * 100}%`;
    } else {
        progressBar.style.width = '0%';
    }
}
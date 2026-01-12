//Ce script c'est pour le callback, CAD le moment ou spotify nous ramene vers notre page
//Donc il est pas très gros, juste un petit redirect, avec la récupération des infos.

function getAccessTokenFromUrl() {
    const urlParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = urlParams.get('access_token');
    return accessToken;
}

window.onload = () => {
    accessToken = getAccessTokenFromUrl()
    localStorage.setItem('spotifyAccessToken', accessToken)
    window.location.href = 'index.html'
}
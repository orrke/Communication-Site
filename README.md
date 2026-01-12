# communication site

This website was made for a fictional company we had to make for this project in one of my resource at the IUT of Nantes.

## Getting Started

This project is pure HTML/CSS/Js, no server needed, so, you can simply open the pages, and it should work. I recommend using the live server, or five server extension on VSCode to facilitate the access to the website.

## My part

On this website, I was more focused on the implementation of the functional parts of the website. My aprt in here consisted in the integration of the APIs from OpenStreetMaps, and Spotify (in the header). I had to create my own API keys, and use them in here (I removed them, of course, so the functional part won't work anymore). I also had to bind the various elements I created to make them work together. There's one specific case on the map, where, when you click a pin (which where manually added by a fellow group member), it will give you a link, and, when you click that link, it will play the playlist on the player in the header, showing you the progress bar of the song, the image cover, the title, the artist, and the possibility to play/pause the song. You just have to authorize the player from playing audio on your website, and, I believe that, in certain browser, you'll also have to allow DRMs to be enabled.
I would've rally liked to be able to add in an example image, but sadly, spotify's API is currently under maintenance apparently, so, I won't be able to illustrate what thios website looks like, since I get errors about invalid URIs (even though the URI is correct).
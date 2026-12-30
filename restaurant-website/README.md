# Restaurant Website

*[Shqip](README.sq.md)*

A five-page website for a made-up restaurant called Green Table, written in plain HTML, CSS and JavaScript.

![The menu page](screenshot.jpg)

It was my final project for the Internet Technologies course at South East European University, June 2026. In December 2026 I fixed the problems listed below and replaced the name, the photos and the logo.

## What's in it

- **Home, About, Menu, Reservations and Contact**, all sharing one stylesheet
- **Menu filter** that shows mains, desserts or everything
- **Booking form** that checks the name, the date and the time
- **Layout for phones and desktop**, using flexbox, grid and a media query

## Open it

Download the folder and open `index.html` in a browser. There's nothing to install. The map on the Contact page needs an internet connection.

## What I fixed later

- **The map was wider than a phone screen**, so the Contact page scrolled sideways. It now fits.
- **The menu bar took up too much of a phone screen.** The links now sit next to each other.
- **The form accepted dates in the past.** Now it doesn't.
- **The name went into the page with `innerHTML`**, so any HTML typed there would run. It's added as plain text now.

## Good to know

The booking form only shows a message. Nothing is sent or saved, because there's no server behind it. The map is from OpenStreetMap.

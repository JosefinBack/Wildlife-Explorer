"use strict";


async function getAnimal(searchText) {
    let baseURL = "https://api.inaturalist.org/v1/taxa";
    let fullURL = `${baseURL}?q=${encodeURIComponent(searchText)}&rank=species`;

    let result = await fetch(fullURL);

    if (!result.ok) {
        throw new Error("Failed to fetch animal data");
    }

    let resultCode = await result.json();

    if (resultCode.results.length === 0) {
        throw new Error("Could not find animal");
    }

    let animal = resultCode.results[0];
    return animal;
}


// - Djurets namn (animal.preferred_common_name);
// - Djurets ID (animal.id);
// - Djurets vetenskapliga namn (animal.name);
// - Djurets djurgrup (animal.iconic_taxon_name);
// - URL:en till den större bilden(animal.default_photo.medium_url);
// - URL:en till Wikipedia-artikeln (animal.wikipedia_url);
//Djurets bevarandestatus (animal.conservation_status);


async function getWikipedia(searchText) {
    let baseURL = "https://en.wikipedia.org/w/api.php";
    let fullURL = `${baseURL}?action=query&prop=extracts&titles=${encodeURIComponent(searchText)}&exintro=1&explaintext=1&redirects=1&format=json&formatversion=2&origin=*`;

    let result = await fetch(fullURL);

    if (!result.ok) {
        throw new Error("Failed to fetch animal data from Wikipedia");
    }

    let resultCode = await result.json();
    let animalInfo = resultCode.query?.pages?.[0];

    if (!animalInfo || animalInfo.missing) {
        throw new Error("Could not find animal on Wikipedia");
    }
    return animalInfo;
}


export async function getAnimalData(searchText) {
    let animal = await getAnimal(searchText);
    let wikiURL = animal.wikipedia_url;

    if (!wikiURL) {
        throw new Error("No Wikipedia URL available for this animal");
    }

    let wikiTitle = decodeURIComponent(wikiURL.split("/").pop());
    let wikiInfo = await getWikipedia(wikiTitle);
    let extraPhotos = [];

    try {
        extraPhotos = await getCommonsPhotos(animal.name);

    } catch (error) {
        console.warn("Could not load additional photos:", error.message);
    }

    let animalData = {
        id: animal.id,
        name: animal.preferred_common_name,
        latinName: animal.name,
        category: animal.iconic_taxon_name,
        image: animal.default_photo?.medium_url ?? null,
        imageAttribution: animal.default_photo?.attribution ?? null,
        imageLicense: animal.default_photo?.license_code ?? null,
        conservationStatus: animal.conservation_status?.status ?? "unknown",
        conservationStatusName: animal.conservation_status?.status_name ?? "unknown",
        wikipediaURL: wikiURL,
        description: wikiInfo?.extract ?? "No description available.",
        extraPhotos: extraPhotos
    };

    return animalData;
}

async function getCommonsPhotos(searchText) {
    let baseURL = "https://commons.wikimedia.org/w/api.php";

    let fullURL = `${baseURL}?action=query&generator=search&gsrsearch=${encodeURIComponent(searchText + " filetype:bitmap")}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url%7Cextmetadata%7Cmime&iiurlwidth=800&format=json&formatversion=2&origin=*`;

    let result = await fetch(fullURL);

    if (!result.ok) {
        throw new Error("Failed to fetch images from Wikimedia Commons");
    }

    let resultCode = await result.json();
    let pages = resultCode.query?.pages ?? [];
    let photos = [];

    pages.sort(function (a, b) {
        return a.index - b.index;
    });

    for (let i = 0; i < pages.length; i++) {
        let photo = pages[i].imageinfo?.[0];

        if (!photo || !photo.thumburl) {
            continue;
        }

        let metadata = photo.extmetadata;
        let artistHTML = metadata?.Artist?.value ?? "";
        let license = metadata?.LicenseShortName?.value ?? "";
        let licenseURL = metadata?.LicenseUrl?.value ?? "";

        if (!artistHTML || !license || !licenseURL) {
            continue;
        }

        let parser = new DOMParser();
        let artistDocument = parser.parseFromString(artistHTML, "text/html");
        let artist = artistDocument.body.textContent.trim();

        photos.push({
            id: pages[i].pageid,
            title: pages[i].title,
            image: photo.thumburl,
            artist: artist,
            license: license,
            licenseURL: licenseURL,
            sourceURL: photo.descriptionurl
        });

        if (photos.length === 2) {
            break;
        }
    }
    return photos;
}


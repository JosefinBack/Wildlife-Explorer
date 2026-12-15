

//Sök efter svart noshörning, latinskt namn: Diceros bicornis



async function getAnimal(searchText) {

    let baseURL = "https://api.inaturalist.org/v1/taxa";
    let fullURL = `${baseURL}?q=${encodeURIComponent(searchText)}&rank=species`;

    let result = await fetch(fullURL);
    let resultCode = await result.json();

    let animal = resultCode.results[0];
    // - Djurets namn (animal.preferred_common_name);
    // - Djurets ID (animal.id);
    // - Djurets vetenskapliga namn (animal.name);
    // - Djurets djurgrup (animal.iconic_taxon_name);
    // - URL:en till den större bilden(animal.default_photo.medium_url);
    // - URL:en till Wikipedia-artikeln (animal.wikipedia_url);
    //Djurets bevarandestatus (animal.conservation_status);

    return animal;
}


async function getWikipedia(searchText) {

    let baseURL = "https://en.wikipedia.org/w/api.php";
    let fullURL = `${baseURL}?action=query&prop=extracts&titles=${encodeURIComponent(searchText)}&exintro=1&explaintext=1&redirects=1&format=json&formatversion=2&origin=*`

    let result = await fetch(fullURL);
    let resultCode = await result.json();
    let animalInfo = resultCode.query.pages[0];

    return animalInfo;
}


async function getAnimalData(searchText) {

    let animal = await getAnimal(searchText);

    let wikiURL = animal.wikipedia_url;
    let wikiTitle = wikiURL.split("/").pop();
    let wikiInfo = await getWikipedia(wikiTitle);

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
        description: wikiInfo?.extract ?? "No description available."
    };

    console.log(animalData);
    return animalData;
}

getAnimalData("Diceros bicornis");

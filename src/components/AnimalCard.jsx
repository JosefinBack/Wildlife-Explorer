"use strict";

import PhotoCredit from "./PhotoCredit.jsx";

function AnimalCard(props) {

    const conservationLevels = [
        { code: "lc", name: "Least Concern" },
        { code: "nt", name: "Near Threatened" },
        { code: "vu", name: "Vulnerable" },
        { code: "en", name: "Endangered" },
        { code: "cr", name: "Critically Endangered" },
        { code: "ew", name: "Extinct in the Wild" },
        { code: "ex", name: "Extinct" }
    ];

    let currentStatus = props.conservationStatus?.toLowerCase() ?? "unknown";

    function splitDescription(description) {
        let sentences = description.trim().split(". ");
        let paragraphs = [];

        for (let i = 0; i < sentences.length; i += 5) {
            let paragraph = sentences.slice(i, i + 5).join(". ");

            if (!paragraph.endsWith(".")) {
                paragraph += ".";
            }

            paragraphs.push(paragraph);
        }
        return paragraphs;
    }

    return (
        <div className="animalCard">

            <div className="animalCardHeader">
                <h2>{props.name}</h2>
            </div>

            <div className="animalCardContent">

                <div className="animalImageSection">
                    <figure className="animalPhoto">
                        <img src={props.image} alt={props.name} />

                        <figcaption className="photoCredit">
                            <PhotoCredit latinName={props.latinName} />

                            <a href={`${import.meta.env.BASE_URL}imageCredits.txt`}
                                target="_blank">
                                Photo credits
                            </a>
                        </figcaption>
                    </figure>

                    {props.extraPhotos.map(function (photo) {
                        return (
                            <figure className="animalPhoto" key={photo.id}>

                                <img
                                    src={photo.image}
                                    alt={props.name}
                                    loading="lazy"
                                />

                                <figcaption className="photoCredit">
                                    Photo: {photo.artist}-
                                    <a
                                        href={photo.licenseURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {photo.license}
                                    </a>

                                    <a
                                        href={photo.sourceURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Wikimedia Commons
                                    </a>

                                </figcaption>

                            </figure>
                        );
                    })}

                </div>

                <div>
                    <div className="animalInfo">
                        <div className="animalShortInfo">
                            <h3>Information</h3>
                            <p className="animalInfoDesign">
                                Category: {props.category}
                            </p>
                            <p className="animalInfoDesign">
                                Scientific Name: {props.latinName}
                            </p>
                        </div>

                        <div className="conservationStatus">
                            <h3>Conservation status</h3>

                            <p className={`statusName status-${currentStatus}`}>
                                {props.conservationStatusName}
                            </p>

                            {currentStatus === "unknown" && (
                                <p className="statusUnavailable">
                                    Conservation status is not available from the API.
                                </p>
                            )}

                            <div className="conservationScale">

                                {conservationLevels.map(function (level) {

                                    let statusClass = "conservationCode";

                                    if (level.code === currentStatus) {
                                        statusClass += " activeStatus";
                                    }

                                    return (
                                        <div
                                            className={`conservationLevel status-${level.code}`}
                                            key={level.code}
                                            title={level.name}
                                        >
                                            <div className="conservationColor"></div>

                                            <div className={statusClass}>
                                                {level.code.toUpperCase()}
                                            </div>
                                        </div>
                                    );
                                })}

                            </div>

                            <div className="conservationLabels">
                                <span>Lower risk</span>
                                <span>Extinction</span>
                            </div>
                        </div>
                    </div>

                    <div className="animalDescription">
                        <h3>About the species</h3>
                        {splitDescription(props.description).map(function (paragraph, index) {
                            return (
                                <p key={index}>{paragraph}</p>
                            );
                        })}

                        <div className="descriptionSource">
                            Source: <a href={props.wikipediaURL} target="_blank">
                                Wikipedia
                            </a>
                            {" · "}
                            <a href="https://creativecommons.org/licenses/by-sa/4.0/"
                                target="_blank">
                                CC BY-SA 4.0
                            </a>
                            <p>Text formatting has been modified.</p>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default AnimalCard;
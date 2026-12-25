"use strict";

function AnimalCard(props) {

    function splitDescription(description) {
        let sentences = description.split(". ");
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
                            {props.imageAttribution} · {props.imageLicense}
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
                            <p>{props.conservationStatusName}</p>
                        </div>
                    </div>

                    <div className="animalDescription">
                        <h3>About the speices</h3>
                        {splitDescription(props.description).map(function (paragraph, index) {
                            return (
                                <p key={index}>{paragraph}</p>
                            );
                        })}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default AnimalCard;
"use strict";

function AnimalCard(props) {

    return (
        <div className="animalCard">

            <h2>{props.name}</h2>

            <div className="animalInfo">
                <p>Scientific name: {props.latinName}</p>
                <p>Category: {props.category}</p>
                <p>Conservation Status: {props.conservationStatusName} ({props.conservationStatus}) </p>
            </div>

            <img src={props.image} alt={props.name} />

            <div className="animalDescription">
                {props.description}
            </div>

        </div>
    )
}

export default AnimalCard;
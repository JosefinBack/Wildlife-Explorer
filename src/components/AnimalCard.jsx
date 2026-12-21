"use strict";

function AnimalCard(props) {

    return (
        <div className="animalCard">

            <h2>{props.name}</h2>
            <p>{props.latinName}</p>
            <p>{props.category}, {props.conservationStatusName}</p>

            <img src={props.image} alt={props.name} />

        </div>
    )
}

export default AnimalCard;
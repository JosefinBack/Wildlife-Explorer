"use strict";

function PhotoCredit(props) {
    let photographer = "";
    let photographerURL = "";

    if (
        props.latinName === "Loxodonta africana" ||
        props.latinName === "Panthera onca" ||
        props.latinName === "Hydrochoerus hydrochaeris" ||
        props.latinName === "Ramphastos toco"
    ) {
        photographer = "© Giles Laurent – gileslaurent.com";
        photographerURL = "https://gileslaurent.com/";
    } else if (
        props.latinName === "Suricata suricatta" ||
        props.latinName === "Hippopotamus amphibius"
    ) {
        photographer = "Diego Delso – delso.photo";
        photographerURL = "https://delso.photo/";
    }

    if (photographer === "") {
        return null;
    }

    return (
        <div className="specialPhotoCredit">
            <a href={photographerURL} target="_blank">
                {photographer}
            </a>
            {" · "}
            <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
            >
                CC BY-SA 4.0
            </a>
        </div>
    );
}

export default PhotoCredit;
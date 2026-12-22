"use strict";

function MenySection(props) {

    function getButtonClass(category) {
        if (props.selectedCategory === category) {
            return "active";
        } else {
            return "";
        }
    }

    return (
        <div className="MenySection">
            <div className="topMenySection">

                <button
                    className={getButtonClass("all")}
                    onClick={function () {
                        props.setSelectedCategory("all");
                    }}>
                    All Animals
                </button>

                <button
                    className={getButtonClass("Amphibia")}
                    onClick={function () {
                        props.setSelectedCategory("Amphibia");
                    }}>
                    Amphibians
                </button>

                <button
                    className={getButtonClass("Aves")}
                    onClick={function () {
                        props.setSelectedCategory("Aves");
                    }}>
                    Birds
                </button>

                <button
                    className={getButtonClass("Mammalia")}
                    onClick={function () {
                        props.setSelectedCategory("Mammalia");
                    }}>
                    Mammals
                </button>

                <button
                    className={getButtonClass("Reptilia")}
                    onClick={function () {
                        props.setSelectedCategory("Reptilia");
                    }}>
                    Reptiles
                </button>
            </div>

            <div className="bottomMenySection">
                <p className="paragrafNoMargin">Showing {props.animalCount} animals</p>
                <div>
                    <input
                        type="text"
                        id="searchAnimal"
                        placeholder="Search"
                        value={props.searchText}
                        onChange={function (event) {
                            props.setSearchText(event.target.value);
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default MenySection;
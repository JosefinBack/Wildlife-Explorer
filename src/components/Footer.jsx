"use strict";

function Footer() {
    return (
        <footer className="footer">

            <div className="footerHeader">
                <h2>Wildlife Atlas</h2>
                <p>An encyclopedia of the animal kingdom</p>
            </div>

            <div className="footerSources">
                <p>Powered by</p>

                <div className="footerLinks">
                    <a href="https://www.inaturalist.org/"
                        target="_blank">
                        iNaturalist
                    </a>

                    <a href="https://en.wikipedia.org/"
                        target="_blank">
                        Wikipedia
                    </a>

                    <a href="https://commons.wikimedia.org/"
                        target="_blank">
                        Wikimedia Commons
                    </a>

                    <a href={`${import.meta.env.BASE_URL}imageCredits.txt`}
                        target="_blank">
                        Image credits
                    </a>
                </div>
            </div>

            <div className="footerBottom">
                <p>Created by Josefin Bäck · 2026 · A student project </p>
            </div>

        </footer>
    );
}

export default Footer;
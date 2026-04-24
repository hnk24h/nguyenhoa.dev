export function SiteFooter() {
  return (
    <footer className="ftco-footer ftco-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Lets talk about</h2>
              <p>
                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the
                blind texts.
              </p>
              <p>
                <a href="#" className="btn btn-primary">
                  Learn more
                </a>
              </p>
            </div>
          </div>
          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-4">
              <h2 className="ftco-heading-2">Links</h2>
              <ul className="list-unstyled">
                <li><a href="#home-section"><span className="fa fa-chevron-right mr-2" />Home</a></li>
                <li><a href="#about-section"><span className="fa fa-chevron-right mr-2" />About</a></li>
                <li><a href="#services-section"><span className="fa fa-chevron-right mr-2" />Services</a></li>
                <li><a href="#projects-section"><span className="fa fa-chevron-right mr-2" />Projects</a></li>
                <li><a href="#contact-section"><span className="fa fa-chevron-right mr-2" />Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 text-center">
            <p>
              Copyright &copy;{new Date().getFullYear()} All rights reserved | This template is made with{" "}
              <i className="fa fa-heart" aria-hidden="true" /> by{" "}
              <a href="https://colorlib.com" target="_blank" rel="noreferrer">
                Colorlib
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

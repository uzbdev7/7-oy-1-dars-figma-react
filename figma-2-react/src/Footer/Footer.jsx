export default function Footer(){
    return (
    //   <!-- FOOTER  -->
  <footer className="site-footer">

    <div className="container site-footer__container">

      {/* <!-- LOGO  --> */}
      <a className="logo site-footer__logo" href="index.html">
        <img className="logo__img" src="img/logo-white.svg" alt="Minimalist logo" width="60" height="32"/>
      </a>

      {/* <!-- SITE NAVIGATOR  --> */}
      <div className="sitenav site-footer__sitenav">
        <ul className="sitenav__list">
          <li className="sitenav__item">
            <a className="sitenav__link sitenav__link--white" href="index.html">Home</a>
          </li>
          <li className="sitenav__item">
            <a className="sitenav__link sitenav__link--white" href="portfolio.html">Portfolio</a>
          </li>
          <li className="sitenav__item">
            <a className="sitenav__link sitenav__link--white" href="contact.html">Contact me</a>
          </li>
        </ul>
      </div>

      {/* <!-- SOCIAL  --> */}
      <ul className="social">
        <li className="social__item">
          <a className="social__link" href="#" target="_blank">
            <img className="social__icon" src="img/social/github.svg" alt="GitHub" width="25" height="24"/>
          </a>
        </li>
        <li className="social__item">
          <a className="social__link" href="#" target="_blank">
            <img className="social__icon" src="img/social/twitter.svg" alt="Twitter" width="24" height="19"/>
          </a>
        </li>
        <li className="social__item">
          <a className="social__link" href="#" target="_blank">
            <img className="social__icon" src="img/social/linkedin.svg" alt="LinkedIn" width="24" height="24"/>
          </a>
        </li>
      </ul>
    </div>
  </footer> 
    )
}
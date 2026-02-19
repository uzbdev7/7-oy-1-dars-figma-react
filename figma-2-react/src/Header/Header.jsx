import logo from '../assets/images/logo.svg'

export default function Header(){
    return (
      <header className="site-header">
          <div className="container site-header__container">

      {/* <!-- LOGO  --> */}
      <a className="logo site-header__logo" href="index.html">
        <img className="logo__img" src={logo} alt="Minimalist logo" width="60" height="32"/>
      </a>

      {/* <!-- SITE NAVIGATOR  --> */}
      <nav className="sitenav site-header__sitenav">
        <ul className="sitenav__list">
          <li className="sitenav__item">
            <a className="sitenav__link sitenav__link--active" href="index.html">Home</a>
          </li>
          <li className="sitenav__item">
            <a className="sitenav__link" href="portfolio.html">Portfolio</a>
          </li>
          <li className="sitenav__item">
            <a className="sitenav__link" href="contact.html">Contact me</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>

    )
}



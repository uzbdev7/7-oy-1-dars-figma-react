import icon from '../assets/images/icon.svg'
import {Link} from 'react-router-dom'

export default function Hero(){
    return(
            // <!-- HERO  -->
    <div className="hero">
      <div className="container hero__container">
        <div className="hero__inner">
          <div className="hero__content">
            <div className="hero__text">Hey, I’m Alex Spencer and I love building beautiful websites</div>
            <Link className="button button--dark hero__button" to="/about">
              <span className="hero__button-icon-wrapper">
                <img className="hero__button-icon" src={icon} alt="" aria-hidden="true" width="16" height="12"/>
              </span>
              <span>About me</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
    )
}
import chrome from "../../assets/images/browser/chroome.svg"
import firefox from "../../assets/images/browser/firefox.svg"
import opera from "../../assets/images/browser/opera.svg"
import '../Extension/Extension.css'

export default function Extension(){
    return(
          <section className="extension">
      <div className="extension__container container">
        <div className="content extension__content">
          <h2 className="content__title">Download the extension</h2>
          <p className="content__description">We’ve got more browsers in the pipeline. Please do let us know if you’ve got a favourite you’d like us to prioritize.</p>
        </div>

        <div className="extension__list-wrapper">
          <ul className="extension__list">
            {/* <!-- CHROOME  --> */}
            <li className="extension__item">
              <div className="extension__card">
                <img className="extension__img" src={chrome} alt="Chroome extension" width="102" height="100"/>
                <div className="extension__card-content">
                  <h3 className="extension__card-title">Add to Chrome</h3>
                  <p className="extension__card-description">Minimum version 62</p>
                </div>
                <button className="button button--big button--big-blue" type="button">Add & Install Extension</button>
              </div>
            </li>
            {/* <!-- FIREFOX  --> */}
            <li className="extension__item">
              <div className="extension__card">
                <img className="extension__img" src={firefox} alt="Firefox extension" width="105" height="100"/>
                <div className="extension__card-content">
                  <h3 className="extension__card-title">Add to Firefox</h3>
                  <p className="extension__card-description">Minimum version 55</p>
                </div>
                <button className="button button--big button--big-blue" type="button">Add & Install Extension</button>
              </div>
            </li>
            {/* <!-- OPERA  --> */}
            <li className="extension__item">
              <div className="extension__card">
                <img className="extension__img" src={opera} alt="Opera extension" width="96" height="100"/>
                <div className="extension__card-content">
                  <h3 className="extension__card-title">Add to Opera</h3>
                  <p className="extension__card-description">Minimum version 46</p>
                </div>
                <button className="button button--big button--big-blue" type="button">Add & Install Extension</button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
    )
}
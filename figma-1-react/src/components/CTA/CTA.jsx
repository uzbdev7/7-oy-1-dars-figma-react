import '../CTA/CTA.css'

export default function CTA(){
    return(
            <section className="cta">
              <div className="cta__container container">
                <div className="cta__inner">
                  <span className="cta__badge">35,000+ ALREADY JOINED</span>
                  <h2 className="cta__title">Stay up-to-date with what<br/>we’re doing</h2>
                  <div className="cta__form-wrapper">
                    <form className="cta__form" action="https://echo.htmlacademy.ru" method="GET" target="_blank">

                      <div className="cta__form-inner">
                        <div className="cta__form-input-wrapper">
                          <input className="cta__form-input"  type="email" placeholder="Enter your email address" name="email" required/>
                          <span className="cta__form-input-errormsg">Whoops, make sure it’s an email</span>
                        </div>
                        <div>
                          <button className="button button--red button--red-contact-us" type="submit">Contact Us</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>
    )
}
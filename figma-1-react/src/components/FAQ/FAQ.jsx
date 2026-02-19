import '../FAQ/FAQ.css'
export default function FAQ(){
    return(
        <section className="faq">
      <div className="content faq__content">
        <h2 className="content__title">Frequently Asked Questions</h2>
        <p className="content__description">Here are some of our FAQs. If you have any other questions you’d like answered please feel free to email us.</p>
      </div>

      {/* <!-- ACCORDION  --> */}
      <div className="faq__accordion">
        <div className="faq__accordion-inner">
          <section className="accordion">
            <header className="accordion__header">
              <h3 className="accordion__title">What is Bookmark?</h3>
              <button className="accordion__button js-accordion-toggler" type="button">
                <svg className="accordion__button-icon" width="20" height="13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="m2 2 8 8 8-8" stroke="currentColor" strokeWidth="3"/></svg>
              </button>
            </header>
            <div className="accordion__content js-accordion-content">
              <div className="accordion__text">Vivamus luctus eros aliquet convallis ultricies. Mauris augumassa,
                ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.</div>
              </div>
            </section>
            <section className="accordion">
              <header className="accordion__header">
                <h3 className="accordion__title">How can I request a new browser?</h3>
                <button className="accordion__button js-accordion-toggler" type="button">

                  <svg className="accordion__button-icon" width="20" height="13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="m2 2 8 8 8-8" stroke="currentColor" strokeWidth="3"/></svg>
                </button>
              </header>
              <div className="accordion__content js-accordion-content">
                <div className="accordion__text">Vivamus luctus eros aliquet convallis ultricies. Mauris augumassa,
                  ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.</div>
                </div>
              </section>
              <section className="accordion">
                <header className="accordion__header">
                  <h3 className="accordion__title">Is there a mobile app?</h3>
                  <button className="accordion__button js-accordion-toggler" type="button">

                    <svg className="accordion__button-icon" width="20" height="13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m2 2 8 8 8-8" stroke="currentColor" strokeWidth="3"/></svg>

                  </button>
                </header>
                <div className="accordion__content js-accordion-content">
                  <div className="accordion__text">Vivamus luctus eros aliquet convallis ultricies. Mauris augumassa,
                    ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.</div>
                  </div>
                </section>
                <section className="accordion">
                  <header className="accordion__header">
                    <h3 className="accordion__title">What about other Chromium browsers?</h3>
                    <button className="accordion__button js-accordion-toggler" type="button">

                      <svg className="accordion__button-icon" width="20" height="13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="m2 2 8 8 8-8" stroke="currentColor" strokeWidth="3"/></svg>

                    </button>
                  </header>
                  <div className="accordion__content js-accordion-content">
                    <div className="accordion__text">Vivamus luctus eros aliquet convallis ultricies. Mauris augumassa,
                      ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.</div>
                    </div>
                  </section>
                </div>
                <a className="button button--blue" href="#">More info</a>
              </div>

            </section>
    )
}
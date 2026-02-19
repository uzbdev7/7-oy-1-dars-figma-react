import about_img from '../assets/images/man.jpg'
import man1x from '../assets/images/man.jpg'
import man2x from '../assets/images/man@2x.jpg'

export default function About(){
    return (
            // <!-- ABOUT-ME  -->
    <div className="about" id="about">

      <div className="container about__container">

        <h1 className="visually-hidden"> Section about author</h1>

        <img className="about__img" src={about_img} alt="Man" width="540" height="600" srcset={`${man1x} 1x, ${man2x} 2x`}/>

        <div className="about__content-wrapper">
          <div className="about__content">
            <h2 className="about__title">About Me</h2>
            <p className="about__description">I’m a junior front-end developer looking for a new role in an exciting company. I focus on writing accessible HTML, using modern CSS practices and writing clean JavaScript. When writing JavaScript code, I mostly use React, but I can adapt to whatever tools are required. I’m based in London, UK, but I’m happy working remotely and have experience in remote teams. When I’m not coding, you’ll find me outdoors. I love being out in nature whether that’s going for a walk, run or cycling. I’d love you to check out my work.</p>
            <a className="button" href="portfolio.html">Go to portfolio</a>
          </div>
        </div>
      </div>
    </div>

    )
}
import React from 'react';
import './hero.scss';

const Hero = () => {
    return (
        <section className='hero' id='home'>
            <div className="hero__bg"></div>
            <div className="hero__wrapper container">
                <h3 className='hero__subtitle'>- Класичні стрижки & Гоління -</h3>
                <h1 className='hero__title'>Rock N Roll Hair</h1>
                <p className="hero__descr">це поєднання старої школи, невимушеної атмосфери <br/> з
                    ретельно складеним саундтреком.</p>
            </div>
        </section>
    );
}

export default Hero;

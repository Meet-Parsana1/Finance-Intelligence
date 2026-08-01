import { featureCards } from '../data';

export default function FeaturesSection() {
      return (
            <section className="section" id="features">
                  <div className="container">
                        <div className="section-head reveal">
                              <span className="eyebrow">Core capabilities</span>
                              <h2>Everything meaningful. Nothing decorative for the sake of it.</h2>
                              <p>
                                    Every feature on the page should support one core promise: helping users understand,
                                    control, and improve their finances more intelligently.
                              </p>
                        </div>

                        <div className="feature-grid">
                              {featureCards.map(([title, copy], index) => (
                                    <article
                                          className={`feature-card reveal ${index % 3 === 1 ? 'reveal--delay' : ''}`}
                                          key={title}
                                    >
                                          <span className="feature-card__icon">{title.slice(0, 2)}</span>
                                          <h3>{title}</h3>
                                          <p>{copy}</p>
                                    </article>
                              ))}
                        </div>
                  </div>
            </section>
      );
}

import { whyPoints } from '../data';

export default function IntelligenceSection() {
      return (
            <section className="section" id="why">
                  <div className="container intelligence-grid">
                        <div className="panel panel--accent reveal">
                              <span className="eyebrow">The differentiator</span>
                              <h2>Your financial data becomes useful only when it becomes intelligent.</h2>
                              <p>
                                    The strongest reason to use Finance Intelligence is not that it stores entries. It is
                                    that it reveals patterns, interprets behavior, and gives users a reason to return each
                                    day with more clarity than yesterday.
                              </p>
                        </div>

                        <div className="why-stack reveal reveal--delay">
                              {whyPoints.map((point) => (
                                    <article className="why-card" key={point}>
                                          <span className="why-card__marker" />
                                          <p>{point}</p>
                                    </article>
                              ))}
                        </div>
                  </div>
            </section>
      );
}

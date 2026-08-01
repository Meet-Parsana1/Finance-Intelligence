import { appLinks } from '../config';

export default function HeroSection() {
      return (
            <section className="hero section">
                  <div className="container hero__grid">
                        <div className="hero__content reveal">
                              <span className="eyebrow">Financial intelligence for real-life money decisions</span>
                              <h1>
                                    Track money.
                                    <br />
                                    Understand behavior.
                                    <br />
                                    Build stability with AI.
                              </h1>
                              <p className="hero__copy">
                                    Finance Intelligence helps students, salaried professionals, and MSME owners track
                                    income, monitor expenses, understand spending patterns, and improve financial
                                    stability through role-based dashboards and AI-powered insights.
                              </p>

                              <div className="hero__actions">
                                    <a className="btn btn--primary" href={appLinks.signup}>
                                          Start Free
                                    </a>
                                    <a className="btn btn--ghost" href="#workflow">
                                          See How It Works
                                    </a>
                              </div>

                              <div className="hero__signals">
                                    <span>Free to start</span>
                                    <span>AI-generated insights</span>
                                    <span>Student, Salaried, MSME ready</span>
                              </div>
                        </div>

                        <div className="hero__visual reveal reveal--delay">
                              <div className="hero-card hero-card--main">
                                    <div className="hero-card__top">
                                          <span className="hero-card__pill">Live Financial Command View</span>
                                          <span className="hero-card__dot">Active</span>
                                    </div>

                                    <div className="hero-metrics">
                                          <div>
                                                <p>Income</p>
                                                <strong>Rs92K</strong>
                                          </div>
                                          <div>
                                                <p>Expenses</p>
                                                <strong>Rs54K</strong>
                                          </div>
                                          <div>
                                                <p>Stability</p>
                                                <strong>Strong</strong>
                                          </div>
                                    </div>

                                    <div className="hero-graph">
                                          <span className="hero-graph__line hero-graph__line--income" />
                                          <span className="hero-graph__line hero-graph__line--expense" />
                                    </div>

                                    <div className="hero-insight">
                                          <div>
                                                <p>AI Insight</p>
                                                <strong>Transport costs are rising faster than your savings rate.</strong>
                                          </div>
                                          <button type="button">Take action</button>
                                    </div>
                              </div>

                              <div className="hero-card hero-card--floating hero-card--role">
                                    <span>Role Dashboards</span>
                                    <strong>Student | Salaried | MSME</strong>
                              </div>

                              <div className="hero-card hero-card--floating hero-card--ai">
                                    <span>AI Layer</span>
                                    <strong>Categorization + insights + behavior analysis</strong>
                              </div>
                        </div>
                  </div>
            </section>
      );
}

import { appLinks } from '../config';

export default function FinalCTASection() {
      return (
            <section className="section">
                  <div className="container">
                        <div className="cta-panel reveal">
                              <span className="eyebrow">Free for now</span>
                              <h2>Start free today and build better financial habits before they become expensive to ignore.</h2>
                              <p>
                                    Finance Intelligence is free to use right now. This is the best moment to enter the
                                    product, build discipline, and create a stronger financial routine from the ground up.
                              </p>
                              <div className="hero__actions">
                                    <a className="btn btn--primary" href={appLinks.signup}>
                                          Create Account
                                    </a>
                                    <a className="btn btn--ghost" href={appLinks.login}>
                                          Login
                                    </a>
                              </div>
                        </div>
                  </div>
            </section>
      );
}

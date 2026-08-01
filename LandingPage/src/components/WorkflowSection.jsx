import { workflowSteps } from '../data';

export default function WorkflowSection() {
      return (
            <section className="section" id="workflow">
                  <div className="container">
                        <div className="section-head reveal">
                              <span className="eyebrow">How it works</span>
                              <h2>From entry to insight to financial stability.</h2>
                              <p>
                                    The product story is simple: capture activity, structure it cleanly, analyze it with
                                    intelligence, and guide the user toward better financial decisions.
                              </p>
                        </div>

                        <div className="workflow-grid">
                              {workflowSteps.map(([step, title, copy], index) => (
                                    <article
                                          className={`workflow-card reveal ${index % 2 ? 'reveal--delay' : ''}`}
                                          key={step}
                                    >
                                          <span className="workflow-card__step">{step}</span>
                                          <h3>{title}</h3>
                                          <p>{copy}</p>
                                    </article>
                              ))}
                        </div>
                  </div>
            </section>
      );
}

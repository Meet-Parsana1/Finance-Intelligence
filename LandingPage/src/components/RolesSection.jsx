import { roleCards } from '../data';

export default function RolesSection() {
      return (
            <section className="section" id="roles">
                  <div className="container">
                        <div className="section-head reveal">
                              <span className="eyebrow">Role-specific experience</span>
                              <h2>Three different financial journeys. Three different dashboard stories.</h2>
                              <p>
                                    Finance Intelligence is not a one-dashboard product. It adapts the experience to the
                                    needs of students, salaried users, and MSME owners.
                              </p>
                        </div>

                        <div className="roles-grid">
                              {roleCards.map((role, index) => (
                                    <article
                                          className={`role-card reveal ${index === 1 ? 'reveal--delay' : ''}`}
                                          key={role.id}
                                    >
                                          <span className="role-card__label">{role.label}</span>
                                          <h3>{role.title}</h3>
                                          <p>{role.copy}</p>
                                          <ul>
                                                {role.bullets.map((bullet) => (
                                                      <li key={bullet}>{bullet}</li>
                                                ))}
                                          </ul>
                                    </article>
                              ))}
                        </div>
                  </div>
            </section>
      );
}

import BrandLogo from './BrandLogo';
import { appLinks } from '../config';

export default function Footer() {
      return (
            <footer className="site-footer">
                  <div className="container footer-grid">
                        <div>
                              <BrandLogo compact />
                              <p className="footer-copy">
                                    Finance Intelligence helps users track, interpret, and improve their financial lives
                                    with AI-powered clarity.
                              </p>
                        </div>

                        <div>
                              <h4>Product</h4>
                              <a href="#features">Features</a>
                              <a href="#roles">Role Dashboards</a>
                              <a href="#showcase">Showcase</a>
                        </div>

                        <div>
                              <h4>Access</h4>
                              <a href={appLinks.login}>Login</a>
                              <a href={appLinks.signup}>Create Account</a>
                              <a href={appLinks.forgotPassword}>Forgot Password</a>
                        </div>
                  </div>
            </footer>
      );
}

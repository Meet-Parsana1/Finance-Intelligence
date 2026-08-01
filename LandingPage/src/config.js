function getFrontendBasePath() {
      if (typeof window === 'undefined') {
            return '/';
      }

      const { protocol, hostname, port, origin } = window.location;
      const isLocalHost = ['localhost', '127.0.0.1'].includes(hostname);

      if (!isLocalHost) {
            return 'https://meet-parsana1.github.io/Finance-Intelligence-Frontend';
      }

      if (port === '5500') {
            return origin;
      }

      return `${protocol}//${hostname}:5500`;
}


const frontendBasePath = getFrontendBasePath();

export const appLinks = {
      login: `${frontendBasePath}/login.html`,
      signup: `${frontendBasePath}/signup.html`,
      forgotPassword: `${frontendBasePath}/forgot-password.html`,
};

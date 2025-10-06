import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';
// Importa provideHttpClient desde common/http
import { provideHttpClient } from '@angular/common/http';
// Importa los servicios OAuth
import { provideOAuthClient, OAuthService, AuthConfig } from 'angular-oauth2-oidc';
import { routes } from './app.routes';

// Tu configuración de autenticación (aquí defines los datos de WSO2)
export const authConfig: AuthConfig = {
  issuer: 'https://localhost:9443/oauth2/token', // Revisa la URL exacta en tu WSO2
  redirectUri: window.location.origin,
  clientId: 'hmbsCKTpViD_LNY4LMPu9m_p7nsa',
  responseType: 'code',
  scope: 'openid profile email internal_login',
  strictDiscoveryDocumentValidation: false, // Crucial para evitar problemas con la validación del documento de discovery
};

// Función de inicialización que se ejecutará al arrancar la app
function initializeOAuth(oauthService: OAuthService): () => Promise<void> {
  return () => {
    oauthService.configure(authConfig);
    return oauthService.loadDiscoveryDocumentAndTryLogin().then(() => { });
  };
}



export const appConfig: ApplicationConfig = {
  providers: [
     // Proveedores del código original al crear el proyecto Angular
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

     // Proveedores necesarios para OAuth (añadidos desde la documentación)
    provideHttpClient(), // Habilita HttpClient para hacer peticiones HTTP
    provideOAuthClient(), // Configura los servicios y componentes de OAuth

    // Configura APP_INITIALIZER para que la app espere a cargar la configuración de OAuth al inicio
    {
      provide: APP_INITIALIZER,
      useFactory: initializeOAuth,
      deps: [OAuthService],
      multi: true
    }

  ]
};

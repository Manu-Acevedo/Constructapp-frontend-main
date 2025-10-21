import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <nav class="navbar navbar-dark bg-primary">
        <div class="container-fluid">
          <a class="navbar-brand" routerLink="/materials">
            <i class="fas fa-building me-2"></i>
            ConstructApp - Gestión de Materiales
          </a>
        </div>
      </nav>
      <main class="container-fluid">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background-color: #f8f9fa;
    }
    .navbar-brand {
      font-weight: 600;
    }
  `]
})
export class AppComponent {
  title = 'constructapp-frontend';
}


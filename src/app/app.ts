import { Component } from '@angular/core';
import { GalleryComponent } from './features/gallery/gallery.component';
import { SidebarComponent } from './features/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, GalleryComponent],
  template: `
    <div class="layout">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <app-gallery></app-gallery>
      </main>
    </div>
  `,
  styles: [`
    .layout { display: flex; }
    .main-content { margin-left: 220px; flex: 1; }
  `]
})
export class App {}
import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  /** Indica si hay internet; se usa para avisar cuando la PWA está sin conexión. */
  protected readonly online = signal(navigator.onLine);

  @HostListener('window:online')
  protected goOnline(): void {
    this.online.set(true);
  }

  @HostListener('window:offline')
  protected goOffline(): void {
    this.online.set(false);
  }
}

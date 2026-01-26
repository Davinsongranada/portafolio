import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { navbar } from "./core/components/navbar/navbar.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portafolio');
}

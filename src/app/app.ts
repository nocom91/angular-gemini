import { Component, signal } from '@angular/core';
import { GenerateText } from './components/generate-text/generate-text';
import { ModelsList } from './components/models-list/models-list';

@Component({
  selector: 'app-root',
  imports: [GenerateText, ModelsList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-gemini');
}

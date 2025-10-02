import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GenAIService } from '../../services/gen-ai-service';
import { GeneratedResponse } from '../../models/generated-response';

@Component({
  selector: 'app-generate-text',
  imports: [FormsModule],
  templateUrl: './generate-text.html',
  styleUrl: './generate-text.scss',
  standalone: true
})
export class GenerateText {
  readonly #genAI = inject(GenAIService);
  prompt = signal('');

  generatedResponse = signal<GeneratedResponse>({ text: '', error: null });

  generateResponse() {
    this.#genAI.generateContent(this.prompt()).subscribe({
      next: (response) => this.generatedResponse.set({ text: response, error: null }),
      error: (response) => this.generatedResponse.set({ text: '', error: 'Error generating text' }),
    });
  }
}

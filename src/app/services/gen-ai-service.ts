import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { GeminiResponse } from '../models/gemini-response';

@Injectable({
  providedIn: 'root'
})
export class GenAIService {
  readonly #http = inject(HttpClient);

  generateContent(prompt: string) {
    return this.#http.post<GeminiResponse>('http://localhost:3000/generate', { prompt }).pipe(
      map((response: any) => response.candidates[0]?.content.parts[0]?.text || 'No Response')
    );
  }
}

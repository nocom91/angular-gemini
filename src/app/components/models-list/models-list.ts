import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';
import { ModelsResponse } from '../../models/models-response';

@Component({
  selector: 'app-models-list',
  imports: [],
  templateUrl: './models-list.html',
  styleUrl: './models-list.scss'
})
export class ModelsList {
  modelsResource = httpResource<ModelsResponse>(() => `http://localhost:3000/models`);

}

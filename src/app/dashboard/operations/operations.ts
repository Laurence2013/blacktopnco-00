import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-operations',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './operations.html',
  styleUrl: './operations.css',
})
export class OperationsComponent {
  // TODO: Connect RxJS data service here to load operations data.
}

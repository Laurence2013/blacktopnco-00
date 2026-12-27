import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-community',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './community.html',
  styleUrl: './community.css',
})
export class CommunityComponent {
  // TODO: Connect RxJS data service here to load community data.
}

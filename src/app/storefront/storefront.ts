import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';

@Component({
  selector: 'app-storefront',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './storefront.html',
  styleUrl: './storefront.css',
})
export class StorefrontComponent {}

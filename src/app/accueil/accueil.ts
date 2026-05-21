import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { Header } from "../header/header";

@Component({
  selector: 'app-accueil',
  imports: [Footer, Header],
  templateUrl: './accueil.html',
  styleUrl: './accueil.scss',
})
export class Accueil {

}

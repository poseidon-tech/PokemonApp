import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { Home } from "./components/home/home";
import { FormsModule } from '@angular/forms';
import { Register } from "./components/register/register";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Home, FormsModule, Register,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PokemonApp');
  message = "This page is dedicated to get pokemon data from the PokeAPI and display it in a list format. You can click on any pokemon to see more details about it.";
  fname = "enter your first name here";
  lname = "enter your last name here";

  onChange(event: Event) {
    this.fname = event.target ? (event.target as HTMLInputElement).value : ''; 
    console.log(this.fname);
  }
  check() {
    console.log(this.lname);
  }  

  val = signal(0);
}

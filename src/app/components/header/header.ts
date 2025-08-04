import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  mode ="light";
  toggleMode() {
    if(this.mode === "light")
      this.mode = "dark";
    else
      this.mode = "light";
    console.log(this.mode);
  }
}

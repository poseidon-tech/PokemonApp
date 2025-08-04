import { Component, inject, input, OnInit, SimpleChanges, } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { Pokemons } from '../pokemon/pokemon';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Pokemonapi } from '../../services/pokemonapi';

@Component({
  selector: 'app-home',
  imports: [Pokemons, ReactiveFormsModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {  
    pokeapi : Pokemonapi = inject(Pokemonapi);
    limit = new FormControl(0);
    len = 0;

    constructor() {
      console.log("Home costructor called");
    }

    ngOnInit() {
      console.log("Home init constructor");
    }

    ngOnChanges(changes : SimpleChanges) {
      console.log("ngOnChanges called, changes:", changes);
    }

    ngDoCheck() {
      console.log("ngDoCheck called");
    }

    //display static list of pokemons
    // pokemonList: Pokemon[] = [
    //     { name: 'Pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
    //     { name: 'Bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
    //     { name: 'Charmander', url: 'https://pokeapi.co/api/v2/pokemon/4/' },
    //     { name: 'Squirtle', url: 'https://pokeapi.co/api/v2/pokemon/7/' }
    // ];

    pokemonList!: Pokemon[];
    onSubmit() {
      this.len  = this.limit.value || 0;
      this.pokeapi.getPokemons(this.len).subscribe((data:any)=>{this.pokemonList = data.results;});
      console.log(this.pokemonList);
    }
       
}

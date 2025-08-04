import { Component,inject,input } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { Pokemonapi } from '../../services/pokemonapi';


@Component({
  selector: 'app-pokemons',
  imports: [],
  templateUrl: './pokemon.html',
  styleUrl: './pokemon.css'
})
export class Pokemons {
  pokemonList = input<Pokemon[]>([])
  pokeapi: Pokemonapi = inject(Pokemonapi);
  pokemon:any;
  
}

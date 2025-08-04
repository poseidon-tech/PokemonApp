import {Injectable,inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Pokemonapi {
    route:string = 'https://pokeapi.co/api/v2/'
    http:HttpClient = inject(HttpClient);
    getPokemons(limit:number = 10){
      console.log("get pokemons is called");
      return this.http.get<any>(`${this.route}pokemon?limit=${limit}`);
    }
    getPokemonByName(name:string){
      console.log("get pokemon by name is called");
      return this.http.get<any>(`${this.route}pokemon/${name}`);
    }
}
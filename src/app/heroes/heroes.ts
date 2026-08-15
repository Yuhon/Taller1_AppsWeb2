import { Component, inject, signal } from '@angular/core';
import { Heroe } from '../service/heroes';


@Component({
  selector: 'app-heroes',
  imports: [],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',
})
export class Heroes {

  private heroeService = inject(Heroe);
  heroes = signal <any[]> ([]);

  ngOnInit(){
    this.heroeService.obtenerHeroes().subscribe(data => {
      this.heroes.set(data);
      console.log(data);
    });
  }

}

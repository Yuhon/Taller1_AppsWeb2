import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
/*ES MUY IMPORTANTE TENERLO EN SINGULAR*/
export class Heroe {
    private http = inject(HttpClient);
    private apiUrl = "https://akabab.github.io/superhero-api/api/all.json";

    obtenerHeroes (){
        return this.http.get<any[]>(this.apiUrl);
    }
}

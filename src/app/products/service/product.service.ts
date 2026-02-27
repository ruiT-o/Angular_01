import { Injectable } from '@angular/core';
import { ProductData } from '../models/productdata';
import { Observable, map} from 'rxjs';//reactive 
import { HttpClient, HttpHeaders } from '@angular/common/http'; 
import { environment } from '../../../environments/environment';



@Injectable({
  providedIn: 'root',
})
export class ProductService {
  
  private products: ProductData[] = [

    {
      id: 1,
      name: 'mesa comedor',
      description: 'awa01',
      price: 700

    },
        {
      id: 2,
      name: 'mesa comedor02',
      description: 'awa02',
      price: 800

    }
  ]
  
  private url = `${environment.apiUrl}/api/products`; // ← cambia esto
  
  //private url: string = 'http://localhost:8080/api/products';
  //inyectar el http cliente para la comunicacion de componnetes
  constructor(private http: HttpClient){}

  // findAll(): Observable<ProductData[]>{
  //  // return of(this.products);
  //  return this.http.get<ProductData[]>(this.url)
  //  .pipe(map((response: any) => response._embeded.products as ProductData[]),
  // );

  // }

  

//   findAll(headers?: HttpHeaders): Observable<ProductData[]> {
//   // Eliminamos el .pipe(map(...)) porque el JSON ya es el array que necesitamos
//   return this.http.get<ProductData[]>(this.url, { headers });
// }


// //  Limpio, sin headers opcionales
findAll(): Observable<ProductData[]> {
  return this.http.get<ProductData[]>(this.url);
}

create(product: ProductData ): Observable<ProductData>{
  return this.http.post<ProductData>(this.url, product); 
}

update(product: ProductData ): Observable<ProductData>{
  return this.http.put<ProductData>(`${this.url}/${product.id}`, product); 
}
delete(id: number): Observable <void> {
     return this.http.delete<void>(`${this.url}/${id}`)
}

}

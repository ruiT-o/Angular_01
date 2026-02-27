import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { ProductData } from '../../models/productdata';
import { Form } from "../form/form";

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [Form],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{

  products: ProductData []= [];

  productSelected: ProductData = new ProductData;

  //private service: ProductService; ya inyectado
   constructor( private service:ProductService ){}

   ngOnInit(): void{//aca sesuscribe al flujo al back
      this.service.findAll().subscribe(data => this.products = data) 
   }

   addProduct01(product: ProductData){//actualiza en los base de datos
    if(product.id > 0){
      this.service.update(product).subscribe(productUpdated =>{

        this.products = this.products.map(prod => {
          if(prod.id == product.id){
            return {...productUpdated }
          } 
          return prod;
        });
      });


    }else{//crea en la base de datos

      this.service.create(product).subscribe(productNew => {//create

        //this.products.push({...productNew});
        this.products = [... this.products, { ...productNew}];

      })

    }
    this.productSelected = new ProductData(); //lo deja en 0 la tabla o en blanco
   }

 
   // para productos e id
   onUpdateProduct(productRow: ProductData): void{ // :void es para que no deluevva nada, se puede o no poneer 

    this.productSelected = {...productRow};// con esto ya no cambia en tiempo real, es la inmutabilidad 
   }

   onDeleteProduct(id: number): void {
    this.service.delete(id).subscribe(()=>{

      this.products = this.products.filter(product => product.id != id);

    })

   }
}

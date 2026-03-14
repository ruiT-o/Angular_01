import { Component, EventEmitter, Input, Output} from '@angular/core';


import { ProductData } from '../../models/productdata';
import { FormsModule, NgForm } from '@angular/forms'; // <--- 1. Importar esto
@Component({
  selector: 'app-form',
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {



@Input() product: ProductData ={
  id: 0,
  name: '',
  description: '',
  price: 0
}
  
@Output() newProductEvent = new EventEmitter

  onSubmit(productForm: NgForm): void {//cuando se envia el formulario no muestre alertas

    if (productForm.valid) {
        this.newProductEvent.emit({...this.product});
        console.log(this.product);
    }
    productForm.resetForm(); // ← solo este

  // Aquí es donde llamarás a tu servicio:
  // this.service.create(this.product).subscribe(...)

  // IMPORTANTE: Resetea el objeto para que el siguiente no tenga el mismo ID o datos
  // this.product = new ProductData();
  
  // // Opcional: inicializa valores por defecto si los necesitas
  // this.product.price = 0;
  }

  clean(): void{

    this.product = new ProductData();
  }
}

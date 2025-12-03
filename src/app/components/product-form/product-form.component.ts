import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product, UpdateProduct } from '../../models/product.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html'
})

export class ProductFormComponent implements OnInit {
  product: Product = { sku: '', name: '', price: 0, brand: '', description: '' };
  isEdit = false;
  
  private userId: any;
  private roleId: any;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId');
    this.roleId = localStorage.getItem('roleId');
    //console.log("User: " + this.userId + " rol: " + this.roleId);

    const idProduct = this.route.snapshot.paramMap.get('id');
    if (idProduct) {
      this.isEdit = true;
      this.productService.getProduct(+idProduct).subscribe(p => this.product = p!);
    }
    else{
      this.isEdit = false;
    }


  }

  save() {
    if (this.isEdit) {
      const dto: UpdateProduct = { ...this.product };
      this.productService.update(this.product.id!, this.userId, dto).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } 
    else {
      this.productService.create(this.product,this.userId).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }
}

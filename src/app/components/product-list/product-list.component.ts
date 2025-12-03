import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { AuthService } from 'src/app/services/auth.service.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
})

export class ProductListComponent implements OnInit {
  
  products: Product[] = [];
  loading = true;
  
  private userId: any;
  private roleId: any;

  constructor(private productService: ProductService, 
              private router: Router,
              public authService: AuthService  ) {}

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId');
    this.roleId = localStorage.getItem('roleId');
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar productos', err);
        this.loading = false;
      }
    });
  }

  viewProduct(id: number) {
    this.router.navigate(['/products', id]);
  }

  saveProduct() {
    this.router.navigate(['/products/create']);
  }

  editProduct(id: number) {
    this.router.navigate(['/products/edit', id]);
  }

  deleteProduct(id: number) {

    this.productService.delete(id, this.userId).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
      },
      error: (err) => {
        console.error('Error al eliminar producto', err);
      }
    });

  }

}

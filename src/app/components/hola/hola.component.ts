import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-hola',
  templateUrl: './hola.component.html',
  styleUrls: ['./hola.component.scss']
})
export class HolaComponent implements OnInit {

  logs: any[] = [];
  userId: any; 

  constructor(private productService: ProductService) {}

  ngOnInit(): void {

    this.userId = localStorage.getItem('userId');
    this.loadLogs();
  }

  loadLogs(): void {
    this.productService.getAllLogs(this.userId).subscribe({
      next: (res) => this.logs = res ,
      error: (err) => console.error('Error cargando logs', err)
    });
  }

}

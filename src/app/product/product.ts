import { Component ,ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../api-service';
import { Card } from "../card/card";

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: any[] = [];

  constructor(private apiService: ApiService , private cdr: ChangeDetectorRef ) {}

  ngOnInit(){
    this.apiService.getProducts().subscribe((data: any) => {
      this.products = data;
      this.cdr.detectChanges();
    });
  }
  }


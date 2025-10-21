import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Material, Supplier } from '../models/material.model';

@Injectable({
  providedIn: 'root'
})
export class MaterialService {
  private apiUrl = 'http://localhost:8080/api/materials';
  private suppliersUrl = 'http://localhost:8080/api/suppliers';

  constructor(private http: HttpClient) { }

  //Operaciones CRUD de los materiales
  getMaterials(): Observable<Material[]> {
    return this.http.get<Material[]>(this.apiUrl);
  }

  getMaterial(id: number): Observable<Material> {
    return this.http.get<Material>(`${this.apiUrl}/${id}`);
  }

  createMaterial(material: Material): Observable<Material> {
    return this.http.post<Material>(this.apiUrl, material);
  }

  updateMaterial(id: number, material: Material): Observable<Material> {
    return this.http.put<Material>(`${this.apiUrl}/${id}`, material);
  }

  deleteMaterial(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  //Operaciones de los proveedores
  getSuppliers(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(this.suppliersUrl);
  }

  getSupplier(id: number): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.suppliersUrl}/${id}`);
  }

  //Métodos en el backend
  getLowStockMaterials(): Observable<Material[]> {
    return this.http.get<Material[]>(`${this.apiUrl}/low-stock`);
  }

  searchMaterials(name: string): Observable<Material[]> {
    const params = new HttpParams().set('name', name);
    return this.http.get<Material[]>(`${this.apiUrl}/search`, { params });
  }
}


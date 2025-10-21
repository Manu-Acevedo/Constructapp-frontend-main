import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Material } from '../../models/material.model';
import { MaterialService } from '../../services/material.service';

@Component({
  selector: 'app-material',
  templateUrl: './material-component.html',
  styleUrls: ['./material-component.css']
})
export class MaterialComponent implements OnInit {
  materials: Material[] = [];
  filteredMaterials: Material[] = [];
  materialToDelete: Material | null = null;
  showDeleteModal = false;
  searchTerm = '';
  isLoading = true;
  errorMessage = '';

  constructor(
    private materialService: MaterialService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadMaterials();
  }

  loadMaterials(): void {
    this.isLoading = true;
    this.materialService.getMaterials().subscribe({
      next: (data) => {
        this.materials = data;
        this.filteredMaterials = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading materials:', error);
        this.errorMessage = 'Error al cargar los materiales';
        this.isLoading = false;
      }
    });
  }

  searchMaterials(): void {
    if (!this.searchTerm.trim()) {
      this.filteredMaterials = this.materials;
      return;
    }

    this.filteredMaterials = this.materials.filter(material =>
      material.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      material.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      material.supplier.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openDeleteModal(material: Material): void {
    this.materialToDelete = material;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.materialToDelete = null;
  }

  confirmDelete(): void {
    if (this.materialToDelete && this.materialToDelete.id) {
      this.materialService.deleteMaterial(this.materialToDelete.id).subscribe({
        next: () => {
          this.loadMaterials();
          this.closeDeleteModal();
        },
        error: (error) => {
          console.error('Error deleting material:', error);
          this.errorMessage = 'Error al eliminar el material';
          this.closeDeleteModal();
        }
      });
    }
  }

  editMaterial(material: Material): void {
    if (material.id) {
      this.router.navigate(['/materials/edit', material.id]);
    }
  }

  viewMaterial(material: Material): void {
    if (material.id) {
      this.router.navigate(['/materials/view', material.id]);
    }
  }

  getStockStatus(material: Material): string {
    if (material.stockQuantity <= material.minStock) {
      return 'low-stock';
    } else if (material.stockQuantity <= material.minStock * 2) {
      return 'warning-stock';
    }
    return 'normal-stock';
  }

  getStockStatusText(material: Material): string {
    if (material.stockQuantity <= material.minStock) {
      return 'Stock Bajo';
    } else if (material.stockQuantity <= material.minStock * 2) {
      return 'Stock Medio';
    }
    return 'Stock Normal';
  }

  //Método para navegar al formulario de un nuevo material
  navigateToNewMaterial(): void {
    this.router.navigate(['/materials/new']);
  }
}


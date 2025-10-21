import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Material, Supplier } from '../../models/material.model';
import { MaterialService } from '../../services/material.service';

@Component({
  selector: 'app-material-form',
  templateUrl: './material-form-component.html',
  styleUrls: ['./material-form-component.css']
})
export class MaterialFormComponent implements OnInit {
  materialForm: FormGroup;
  suppliers: Supplier[] = [];
  isEdit = false;
  materialId: number | null = null;
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private materialService: MaterialService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.materialForm = this.createForm();
  }

  ngOnInit(): void {
    this.loadSuppliers();

    this.materialId = this.route.snapshot.params['id'];
    if (this.materialId) {
      this.isEdit = true;
      this.loadMaterial(this.materialId);
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100),
        Validators.pattern(/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\-_]+$/)
      ]],
      description: ['', [
        Validators.maxLength(500)
      ]],
      unitPrice: [0, [
        Validators.required,
        Validators.min(0.01),
        Validators.max(1000000)
      ]],
      stockQuantity: [0, [
        Validators.required,
        Validators.min(0),
        Validators.max(100000),
        Validators.pattern(/^[0-9]+$/)
      ]],
      minStock: [0, [
        Validators.required,
        Validators.min(0),
        Validators.max(10000),
        Validators.pattern(/^[0-9]+$/)
      ]],
      supplier: [null, [
        Validators.required
      ]]
    }, {
      validators: this.stockValidators
    });
  }

  //Validadores personalizados para las relaciones de stock
  stockValidators(form: FormGroup) {
    const stockQuantity = form.get('stockQuantity')?.value;
    const minStock = form.get('minStock')?.value;

    if (stockQuantity !== null && minStock !== null && stockQuantity < minStock) {
      form.get('stockQuantity')?.setErrors({ stockBelowMin: true });
    } else {
      form.get('stockQuantity')?.setErrors(null);
    }

    return null;
  }

  loadSuppliers(): void {
    this.isLoading = true;
    this.materialService.getSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading suppliers:', error);
        this.errorMessage = 'Error al cargar los proveedores';
        this.isLoading = false;
      }
    });
  }

  loadMaterial(id: number): void {
    this.isLoading = true;
    this.materialService.getMaterial(id).subscribe({
      next: (material) => {
        this.materialForm.patchValue({
          ...material,
          supplier: material.supplier
        });
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading material:', error);
        this.errorMessage = 'Error al cargar el material';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.materialForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      const formValue = this.materialForm.value;

      const material: Material = {
        ...formValue,
        supplier: formValue.supplier
      };

      const operation = this.isEdit && this.materialId
        ? this.materialService.updateMaterial(this.materialId, material)
        : this.materialService.createMaterial(material);

      operation.subscribe({
        next: (savedMaterial) => {
          this.isSubmitting = false;
          this.router.navigate(['/materials']);
        },
        error: (error) => {
          console.error('Error saving material:', error);
          this.errorMessage = this.isEdit
            ? 'Error al actualizar el material'
            : 'Error al crear el material';
          this.isSubmitting = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.materialForm.controls).forEach(key => {
      const control = this.materialForm.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    if (this.materialForm.dirty) {
      if (confirm('¿Está seguro de que desea cancelar? Los cambios no guardados se perderán.')) {
        this.router.navigate(['/materials']);
      }
    } else {
      this.router.navigate(['/materials']);
    }
  }

  //Getters para los controles del formulario
  get name() { return this.materialForm.get('name'); }
  get description() { return this.materialForm.get('description'); }
  get unitPrice() { return this.materialForm.get('unitPrice'); }
  get stockQuantity() { return this.materialForm.get('stockQuantity'); }
  get minStock() { return this.materialForm.get('minStock'); }
  get supplier() { return this.materialForm.get('supplier'); }

  //Métodos auxiliares para los mensajes de validación
  getFieldError(fieldName: string): string {
    const field = this.materialForm.get(fieldName);
    if (field?.errors && field.touched) {
      const errors = field.errors;

      if (errors['required']) return 'Este campo es obligatorio';
      if (errors['minlength']) return `Mínimo ${errors['minlength'].requiredLength} caracteres`;
      if (errors['maxlength']) return `Máximo ${errors['maxlength'].requiredLength} caracteres`;
      if (errors['min']) return `El valor mínimo es ${errors['min'].min}`;
      if (errors['max']) return `El valor máximo es ${errors['max'].max}`;
      if (errors['pattern']) {
        if (fieldName === 'name') return 'Solo se permiten letras, números, espacios y guiones';
        return 'Formato inválido';
      }
      if (errors['stockBelowMin']) return 'El stock no puede ser menor al stock mínimo';
    }
    return '';
  }
}


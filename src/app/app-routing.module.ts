import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaterialComponent } from './pages/material-component/material-component';
import { MaterialFormComponent } from './pages/material-component/material-form-component';

const routes: Routes = [
  //Ruta principal
  //Lista de materiales
  {
    path: 'materials',
    component: MaterialComponent,
    data: { title: 'Gestión de Materiales' }
  },

  //Ruta para crear un nuevo material
  {
    path: 'materials/new',
    component: MaterialFormComponent,
    data: { title: 'Nuevo Material' }
  },

  //Ruta para editar material que ya existe
  {
    path: 'materials/edit/:id',
    component: MaterialFormComponent,
    data: { title: 'Editar Material' }
  },

  //Ruta para ver detalles del material
  {
    path: 'materials/view/:id',
    component: MaterialFormComponent,
    data: { title: 'Detalles del Material', mode: 'view' }
  },

  //Redirección a la lista de materiales
  {
    path: '',
    redirectTo: '/materials',
    pathMatch: 'full'
  },

  //Ruta para manejar rutas no encontradas
  {
    path: '**',
    redirectTo: '/materials'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


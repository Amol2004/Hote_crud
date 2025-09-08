import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';

import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { CrudServiceService } from '../crud-service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ ReactiveFormsModule, CommonModule,NgSelectModule,FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'hotel_crud';
  HotelTemplate: any;
  supplierList: any;
  isRowSelected = false;
  selectedSupplierId: string | null = null;
  isEdit = false;
  isFormEditable = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private crud: CrudServiceService
  ) // private toastr: ToastrService
  {
    this.HotelTemplate = this.fb.group({
      code: ['', Validators.required],
      ledger_name: ['', Validators.required],
      description: ['', Validators.required],
      contact: ['', Validators.required],
      opening_balance: ['', Validators.required],
      balance_type: ['DR', Validators.required],
    });
  }

  ngOnInit() {
    this.getAllSuplier();
  }
  
  onSupplierClick(supplier: any) {
    this.HotelTemplate.disable();
    this.isRowSelected = true;
    this.selectedSupplierId = supplier.supplier_id;
    this.isEdit = true;
    this.isFormEditable = false;

    const clientIDs = this.crud?.clientIds;
    // const url = `/supplier/client/${clientIDs}/supplier/${this.selectedSupplierId}`;
    this.crud
      .get(`supplier/client/${clientIDs}/supplier/${supplier?.supplier_id}`)
      .subscribe({
        next: (resp) => {
          if (resp?.supplier) {
            this.HotelTemplate?.patchValue(resp?.supplier);
          }
        },
      });
  }

  OnSubmit() {
    const payload = {
      ...this.HotelTemplate.value,
      client_id: this.crud.clientIds,
    };

    if (this.isEdit && this.selectedSupplierId) {
      this.crud
        .put(
          `supplier/client/${this.crud.clientIds}/supplier/${this.selectedSupplierId}`,
          payload
        )
        .subscribe({
          next: (res) => {
            console.log('Updated supplier', res);
            this.getAllSuplier();
          },
          error: (err) => {
            console.error('Update supplier error:', err);
          },
        });
    } else {
      this.crud.post(`supplier`, payload).subscribe({
        next: (response) => {
          // this.toastr.success(response?.message || 'Supplier saved successfully!');
          this.getAllSuplier();
        },
        error: (err) => console.error('Save supplier error:', err),
      });
    }
  }
  onEdit() {
    if (this.isRowSelected) {
      this.HotelTemplate?.enable();
    }
  }

  getAllSuplier() {
    const clientIDs = this.crud.clientIds;
    this.crud.get(`supplier/client/${clientIDs}`).subscribe({
      next: (resp) => {
        this.supplierList = resp?.suppliers;
        console.log('Suppliers:', this.supplierList);
      },
      error: (err) => {
        console.error('Error fetching suppliers:', err);
      },
    });
  }

  
    selectedCar: any;

    cars = [
        { id: 1, name: 'Volvo' },
        { id: 2, name: 'Saab' },
        { id: 3, name: 'Opel' },
        { id: 4, name: 'Audi' },
    ];
}

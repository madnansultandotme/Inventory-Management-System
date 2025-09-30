import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

import { SupplierService } from '../../../../core/services/supplier.service';
import { Supplier } from '../../../../shared/models/supplier.model';

@Component({
  selector: 'app-supplier-form',
  template: `
    <div class="supplier-form-container">
      <div class="form-header">
        <button mat-icon-button routerLink="/suppliers" class="back-button">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <div class="header-content">
          <h1>{{ isEditMode ? 'Edit Supplier' : 'Add New Supplier' }}</h1>
          <p>{{ isEditMode ? 'Update supplier information' : 'Enter supplier details to add them to your system' }}</p>
        </div>
      </div>

      <form [formGroup]="supplierForm" (ngSubmit)="onSubmit()">
        <div class="form-sections">
          <!-- Basic Information -->
          <mat-card class="form-section">
            <mat-card-header>
              <mat-card-title>Basic Information</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Company Name *</mat-label>
                  <input matInput formControlName="name" required>
                  <mat-error *ngIf="supplierForm.get('name')?.hasError('required')">
                    Company name is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Contact Person *</mat-label>
                  <input matInput formControlName="contactPerson" required>
                  <mat-error *ngIf="supplierForm.get('contactPerson')?.hasError('required')">
                    Contact person is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Status</mat-label>
                  <mat-select formControlName="status">
                    <mat-option value="active">Active</mat-option>
                    <mat-option value="inactive">Inactive</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Contact Information -->
          <mat-card class="form-section">
            <mat-card-header>
              <mat-card-title>Contact Information</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Email *</mat-label>
                  <input matInput type="email" formControlName="email" required>
                  <mat-error *ngIf="supplierForm.get('email')?.hasError('required')">
                    Email is required
                  </mat-error>
                  <mat-error *ngIf="supplierForm.get('email')?.hasError('email')">
                    Please enter a valid email
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Phone *</mat-label>
                  <input matInput formControlName="phone" required>
                  <mat-error *ngIf="supplierForm.get('phone')?.hasError('required')">
                    Phone number is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Website</mat-label>
                  <input matInput formControlName="website">
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Tax ID</mat-label>
                  <input matInput formControlName="taxId">
                </mat-form-field>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Address Information -->
          <mat-card class="form-section">
            <mat-card-header>
              <mat-card-title>Address Information</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div formGroupName="address">
                <div class="form-row">
                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Street Address *</mat-label>
                    <input matInput formControlName="street" required>
                    <mat-error *ngIf="supplierForm.get('address.street')?.hasError('required')">
                      Street address is required
                    </mat-error>
                  </mat-form-field>
                </div>

                <div class="form-row">
                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>City *</mat-label>
                    <input matInput formControlName="city" required>
                    <mat-error *ngIf="supplierForm.get('address.city')?.hasError('required')">
                      City is required
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>State *</mat-label>
                    <input matInput formControlName="state" required>
                    <mat-error *ngIf="supplierForm.get('address.state')?.hasError('required')">
                      State is required
                    </mat-error>
                  </mat-form-field>
                </div>

                <div class="form-row">
                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>ZIP Code *</mat-label>
                    <input matInput formControlName="zipCode" required>
                    <mat-error *ngIf="supplierForm.get('address.zipCode')?.hasError('required')">
                      ZIP code is required
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>Country *</mat-label>
                    <input matInput formControlName="country" required>
                    <mat-error *ngIf="supplierForm.get('address.country')?.hasError('required')">
                      Country is required
                    </mat-error>
                  </mat-form-field>
                </div>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Additional Information -->
          <mat-card class="form-section">
            <mat-card-header>
              <mat-card-title>Additional Information</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Payment Terms</mat-label>
                  <mat-select formControlName="paymentTerms">
                    <mat-option value="Net 30">Net 30</mat-option>
                    <mat-option value="Net 60">Net 60</mat-option>
                    <mat-option value="Net 90">Net 90</mat-option>
                    <mat-option value="COD">Cash on Delivery</mat-option>
                    <mat-option value="Prepaid">Prepaid</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Notes</mat-label>
                  <textarea matInput formControlName="notes" rows="4" 
                           placeholder="Additional notes about this supplier..."></textarea>
                </mat-form-field>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <div class="form-actions">
          <button mat-button type="button" routerLink="/suppliers">Cancel</button>
          <button mat-raised-button color="primary" type="submit" 
                  [disabled]="supplierForm.invalid || loading">
            <mat-spinner *ngIf="loading" diameter="20"></mat-spinner>
            <span *ngIf="!loading">{{ isEditMode ? 'Update' : 'Create' }} Supplier</span>
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .supplier-form-container {
      padding: 24px;
      max-width: 800px;
      margin: 0 auto;
    }

    .form-header {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 32px;
    }

    .back-button {
      margin-top: 8px;
    }

    .header-content h1 {
      margin: 0 0 8px 0;
      font-size: 2rem;
      font-weight: 300;
    }

    .header-content p {
      margin: 0;
      color: #666;
    }

    .form-sections {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 32px;
    }

    .form-section {
      overflow: visible;
    }

    .form-row {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }

    .form-row:last-child {
      margin-bottom: 0;
    }

    .full-width {
      flex: 1;
    }

    .half-width {
      flex: 1;
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 16px;
      padding-top: 24px;
      border-top: 1px solid #eee;
    }

    @media (max-width: 768px) {
      .supplier-form-container {
        padding: 16px;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }

      .half-width {
        width: 100%;
      }

      .form-actions {
        flex-direction: column-reverse;
      }
    }
  `]
})
export class SupplierFormComponent implements OnInit {
  supplierForm: FormGroup;
  loading = false;
  isEditMode = false;
  supplierId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.supplierForm = this.createForm();
  }

  ngOnInit(): void {
    this.supplierId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.supplierId;

    if (this.isEditMode && this.supplierId) {
      this.loadSupplier(this.supplierId);
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      contactPerson: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      website: [''],
      taxId: [''],
      status: ['active'],
      paymentTerms: ['Net 30'],
      notes: [''],
      address: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required],
        zipCode: ['', Validators.required],
        country: ['', Validators.required]
      })
    });
  }

  private loadSupplier(id: string): void {
    this.loading = true;
    this.supplierService.getSupplier(id).subscribe({
      next: (supplier) => {
        this.supplierForm.patchValue(supplier);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading supplier:', error);
        this.snackBar.open('Error loading supplier', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.supplierForm.valid) {
      this.loading = true;
      const supplierData = this.supplierForm.value;

      const operation = this.isEditMode && this.supplierId
        ? this.supplierService.updateSupplier(this.supplierId, supplierData)
        : this.supplierService.createSupplier(supplierData);

      operation.subscribe({
        next: () => {
          const message = this.isEditMode ? 'Supplier updated successfully' : 'Supplier created successfully';
          this.snackBar.open(message, 'Close', { duration: 3000 });
          this.router.navigate(['/suppliers']);
        },
        error: (error) => {
          console.error('Error saving supplier:', error);
          const message = this.isEditMode ? 'Error updating supplier' : 'Error creating supplier';
          this.snackBar.open(message, 'Close', { duration: 3000 });
          this.loading = false;
        }
      });
    }
  }
}
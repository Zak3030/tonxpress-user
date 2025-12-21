import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-new-subscription-plan',
  templateUrl: './new-subscription-plan.component.html',
})
export class NewSubscriptionPlanComponent implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  // private snackBar = inject(MatSnackBar);
  private http = inject(HttpClient);

  apiUrl = environment.baseURL;

  subscriptionForm!: FormGroup;
  loading = false;

  isEditMode = false;
  subscriptionPlanId?: string;

  pageTitle = 'Create Subscription Plan';
  submitLabel = 'Save';

  // Dropdown data
  durationTypes = ['Days', 'Months', 'Years', 'Lifetime'];
  statuses = ['Active', 'Inactive'];
  currencies = ['ETB', 'USD'];

  ngOnInit(): void {
    this.buildForm();
    this.detectMode();
    this.handleSmartBehaviors();
  }

  // -------------------------
  // FORM
  // -------------------------
  private buildForm(): void {
    this.subscriptionForm = this.fb.group({
      key: ['', Validators.required],
      name: ['', Validators.required],
      description: [''],

      durationType: ['Months', Validators.required],
      durationValue: [1, [Validators.required, Validators.min(1)]],

      currency: ['ETB', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],

      whiteLabel: [false],
      apiAccess: [false],
      status: ['Active', Validators.required],
    });
  }

  // -------------------------
  // EDIT MODE
  // -------------------------
  private detectMode(): void {
    this.subscriptionPlanId = this.route.snapshot.paramMap.get('id') ?? undefined;

    if (this.subscriptionPlanId) {
      this.isEditMode = true;
      this.pageTitle = 'Edit Subscription Plan';
      this.submitLabel = 'Update';

      this.subscriptionForm.get('key')?.disable();

      this.loadSubscriptionPlan(this.subscriptionPlanId);
    }
  }

  private loadSubscriptionPlan(id: string): void {
    this.loading = true;

    this.http.get<any>(`${this.apiUrl}/SubscriptionPlan/${id}`).subscribe({
      next: (res) => {
        this.subscriptionForm.patchValue(res);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        // this.snackBar.open('Failed to load subscription plan', 'Close', { duration: 4000 });
      }
    });
  }

  // -------------------------
  // SMART FORM LOGIC
  // -------------------------
  private handleSmartBehaviors(): void {

    // Auto-generate key from name (create only)
    this.subscriptionForm.get('name')?.valueChanges.subscribe(name => {
      if (!this.isEditMode && name) {
        const key = name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
        this.subscriptionForm.get('key')?.setValue(key, { emitEvent: false });
      }
    });

    // Lifetime duration logic
    this.subscriptionForm.get('durationType')?.valueChanges.subscribe(type => {
      const ctrl = this.subscriptionForm.get('durationValue');
      if (type === 'Lifetime') {
        ctrl?.disable();
        ctrl?.setValue(0);
      } else {
        ctrl?.enable();
        if (!ctrl?.value) ctrl?.setValue(1);
      }
    });
  }

  // -------------------------
  // SUBMIT
  // -------------------------
  submit(): void {
    if (this.subscriptionForm.invalid) {
      this.subscriptionForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {
      this.subscriptionForm.get('key')?.enable();
    }

    const payload = this.subscriptionForm.value;
    this.loading = true;

    const request$ = this.isEditMode
      ? this.http.put(`${this.apiUrl}/SubscriptionPlan/${this.subscriptionPlanId}`, payload)
      : this.http.post(`${this.apiUrl}/SubscriptionPlan`, payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        // this.snackBar.open('Subscription Plan saved successfully', 'OK', { duration: 4000 });
        this.router.navigate(['/subscription-plan']);
      },
      error: () => {
        this.loading = false;
        // this.snackBar.open('Something went wrong', 'Error', { duration: 4000 });
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/subscription-plan']);
  }

  // Template helper
  hasError(control: string, error: string): boolean {
    return (
      this.subscriptionForm.get(control)?.touched === true &&
      this.subscriptionForm.get(control)?.hasError(error) === true
    );
  }
}

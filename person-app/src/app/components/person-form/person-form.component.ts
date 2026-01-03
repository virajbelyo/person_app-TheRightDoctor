import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-person-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './person-form.component.html',
  styleUrls: ['./person-form.component.css']
})
export class PersonFormComponent implements OnInit {
  person: Person = {
    name: '',
    age: 0,
    gender: 'Male',
    mobileNumber: ''
  };
  isEditMode = false;
  personId: string | null = null;
  loading = false;
  error = '';
  success = '';

  constructor(
    private personService: PersonService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.personId = this.route.snapshot.paramMap.get('id');
    if (this.personId) {
      this.isEditMode = true;
      this.loadPerson();
    }
  }

  loadPerson(): void {
    if (this.personId) {
      this.loading = true;
      this.personService.getPersonById(this.personId).subscribe({
        next: (data) => {
          this.person = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load person';
          this.loading = false;
          console.error(err);
        }
      });
    }
  }

  onSubmit(): void {
    this.loading = true;
    this.error = '';
    this.success = '';

    if (this.isEditMode && this.personId) {
      this.personService.updatePerson(this.personId, this.person).subscribe({
        next: () => {
          this.success = 'Person updated successfully!';
          this.loading = false;
          setTimeout(() => this.router.navigate(['/']), 1500);
        },
        error: (err) => {
          this.error = 'Failed to update person';
          this.loading = false;
          console.error(err);
        }
      });
    } else {
      this.personService.createPerson(this.person).subscribe({
        next: () => {
          this.success = 'Person created successfully!';
          this.loading = false;
          setTimeout(() => this.router.navigate(['/']), 1500);
        },
        error: (err) => {
          this.error = 'Failed to create person';
          this.loading = false;
          console.error(err);
        }
      });
    }
  }
}

import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PhotosService } from '../../services/photos.service';
import { AuthService } from '../../services/auth.service';
import { PhotoCardComponent } from '../photo-card/photo-card.component';
import { Photo } from '../../models/photo.model';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule, PhotoCardComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent implements OnInit {
  photos = signal<Photo[]>([]);
  showForm = signal(false);
  loading = signal(false);
  error = signal('');

  newUrl = '';
  newTitle = '';

  totalLikes = computed(() =>
    this.photos().reduce((acc, p) => acc + p.likes, 0)
  );

  hasPhotos = computed(() => this.photos().length > 0);

  constructor(
    private photosService: PhotosService,
    public auth: AuthService
  ) {}

  trackById(_index: number, photo: Photo): string {
    return photo.id;
  }

  ngOnInit(): void {
    this.loadPhotos();
  }

  loadPhotos(): void {
    this.loading.set(true);
    this.error.set('');

    this.photosService.getAll().subscribe({
      next: (data) => {
        this.photos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Missing json-server or API error');
        this.loading.set(false);
      }
    });
  }

  add(): void {
    if (!this.newUrl.trim() || !this.newTitle.trim()) return;

    const newPhoto: Omit<Photo, 'id'> = {
      title: this.newTitle.trim(),
      url: this.newUrl.trim(),
      author: this.auth.user,
      likes: 0,
      likedBy: []
    };

    this.photosService.add(newPhoto).subscribe({
      next: (photo) => {
        this.photos.update(list => [...list, photo]);
        this.newUrl = '';
        this.newTitle = '';
        this.showForm.set(false);
      }
    });
  }

  like(photo: Photo): void {
    const user = this.auth.user;

    if (!user || photo.author === user || photo.likedBy.includes(user)) return;

    const updated: Photo = {
      ...photo,
      likes: photo.likes + 1,
      likedBy: [...photo.likedBy, user]
    };

    this.photosService.updateLikes(updated).subscribe({
      next: () => {
        this.photos.update(list =>
          list.map(p => p.id === photo.id ? updated : p)
        );
      }
    });
  }

  delete(id: string): void {
    this.photosService.delete(id).subscribe({
      next: () => {
        this.photos.update(list => list.filter(p => p.id !== id));
      }
    });
  }
}
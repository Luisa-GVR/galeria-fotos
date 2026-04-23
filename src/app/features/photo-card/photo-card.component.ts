import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Photo } from '../../models/photo.model';

@Component({
  selector: 'app-photo-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-card.component.html',
  styleUrl: './photo-card.component.css'
})
export class PhotoCardComponent implements OnChanges {
  @Input() photo!: Photo;
  @Input() currentUser: string = '';
  @Output() onLike = new EventEmitter<Photo>();
  @Output() onDelete = new EventEmitter<string>();

  imageError = false;

  // local state synced with @Input
  isMine = false;
  alreadyLiked = false;
  canLike = false;
  likeTooltip = '';

  ngOnChanges(changes: SimpleChanges): void {
    this.isMine = this.currentUser === this.photo?.author;
    this.alreadyLiked = this.photo?.likedBy?.includes(this.currentUser) ?? false;
    this.canLike = !!this.currentUser && !this.isMine && !this.alreadyLiked;

    this.likeTooltip = !this.currentUser ? 'log in to like'
      : this.isMine ? 'this is your photo'
      : this.alreadyLiked ? 'already liked'
      : 'like';
  }

  like(): void {
    this.onLike.emit(this.photo);
  }

  delete(): void {
    this.onDelete.emit(this.photo.id);
  }

  handleImageError(): void {
    this.imageError = true;
  }
}
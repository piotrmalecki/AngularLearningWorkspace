import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

@Injectable({
  providedIn: 'root'
})
export class MockApiService {
  private posts: Post[] = [
    { id: 1, title: 'First Post', body: 'This is the first post content', userId: 1 },
    { id: 2, title: 'Second Post', body: 'This is the second post content', userId: 1 },
    { id: 3, title: 'Third Post', body: 'This is the third post content', userId: 2 },
  ];

  private nextId = 4;

  getPosts(): Observable<Post[]> {
    return of([...this.posts]).pipe(delay(500)); // Simulate network delay
  }

  getPost(id: number): Observable<Post> {
    const post = this.posts.find(p => p.id === id);
    if (post) {
      return of({...post}).pipe(delay(300));
    }
    return throwError(() => new Error('Post not found'));
  }

  createPost(post: Omit<Post, 'id'>): Observable<Post> {
    const newPost = { ...post, id: this.nextId++ };
    this.posts.push(newPost);
    return of(newPost).pipe(delay(500));
  }

  updatePost(id: number, updates: Partial<Post>): Observable<Post> {
    const index = this.posts.findIndex(p => p.id === id);
    if (index !== -1) {
      this.posts[index] = { ...this.posts[index], ...updates };
      return of(this.posts[index]).pipe(delay(500));
    }
    return throwError(() => new Error('Post not found'));
  }

  deletePost(id: number): Observable<void> {
    const index = this.posts.findIndex(p => p.id === id);
    if (index !== -1) {
      this.posts.splice(index, 1);
      return of(void 0).pipe(delay(500));
    }
    return throwError(() => new Error('Post not found'));
  }
}

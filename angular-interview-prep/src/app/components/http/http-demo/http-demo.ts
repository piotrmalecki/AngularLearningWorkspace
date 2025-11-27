import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockApiService, Post } from '../../../services/mock-api.service';

@Component({
  selector: 'app-http-demo',
  imports: [CommonModule, FormsModule],
  templateUrl: './http-demo.html',
  styleUrl: './http-demo.css',
})
export class HttpDemo implements OnInit {
  posts: Post[] = [];
  selectedPost: Post | null = null;
  loading = false;
  error: string | null = null;

  newPost = {
    title: '',
    body: '',
    userId: 1
  };

  constructor(private apiService: MockApiService) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading = true;
    this.error = null;

    this.apiService.getPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load posts: ' + err.message;
        this.loading = false;
      }
    });
  }

  loadPost(id: number) {
    this.loading = true;
    this.error = null;

    this.apiService.getPost(id).subscribe({
      next: (post) => {
        this.selectedPost = post;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load post: ' + err.message;
        this.loading = false;
      }
    });
  }

  createPost() {
    if (!this.newPost.title || !this.newPost.body) {
      this.error = 'Title and body are required';
      return;
    }

    this.loading = true;
    this.error = null;

    this.apiService.createPost(this.newPost).subscribe({
      next: (post) => {
        this.posts.push(post);
        this.newPost = { title: '', body: '', userId: 1 };
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to create post: ' + err.message;
        this.loading = false;
      }
    });
  }

  deletePost(id: number) {
    this.loading = true;
    this.error = null;

    this.apiService.deletePost(id).subscribe({
      next: () => {
        this.posts = this.posts.filter(p => p.id !== id);
        if (this.selectedPost?.id === id) {
          this.selectedPost = null;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to delete post: ' + err.message;
        this.loading = false;
      }
    });
  }
}

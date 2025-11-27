import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subject, BehaviorSubject, ReplaySubject, interval, of, fromEvent } from 'rxjs';
import { map, filter, debounceTime, distinctUntilChanged, take, takeUntil, switchMap, mergeMap } from 'rxjs/operators';

@Component({
  selector: 'app-rxjs-demo',
  imports: [CommonModule],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css',
})
export class RxjsDemo implements OnDestroy {
  // Observable examples
  basicObservable$: Observable<number> = of(1, 2, 3, 4, 5);
  intervalObservable$: Observable<number> = interval(1000).pipe(take(5));

  // Subject examples
  subject$ = new Subject<string>();
  behaviorSubject$ = new BehaviorSubject<number>(0);
  replaySubject$ = new ReplaySubject<string>(3); // buffer 3 values

  // Display values
  basicValues: number[] = [];
  intervalValue = 0;
  subjectMessages: string[] = [];
  behaviorValue = 0;
  replayMessages: string[] = [];
  searchResults: string[] = [];
  operatorResults: number[] = [];

  // Cleanup
  private destroy$ = new Subject<void>();

  searchTerm$ = new Subject<string>();

  constructor() {
    // Setup search with debounce
    this.searchTerm$.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(term => {
      this.searchResults.push(`Searching for: ${term}`);
    });

    // Subscribe to BehaviorSubject
    this.behaviorSubject$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(val => this.behaviorValue = val);
  }

  // Basic Observable
  runBasicObservable() {
    this.basicValues = [];
    this.basicObservable$.subscribe(val => {
      this.basicValues.push(val);
    });
  }

  // Interval Observable
  runIntervalObservable() {
    this.intervalValue = 0;
    this.intervalObservable$.subscribe(val => {
      this.intervalValue = val;
    });
  }

  // Subject (multicast)
  emitToSubject() {
    const message = `Message at ${new Date().toLocaleTimeString()}`;
    this.subject$.next(message);
  }

  subscribeToSubject() {
    this.subject$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(msg => {
      this.subjectMessages.push(`Subscriber received: ${msg}`);
    });
  }

  // BehaviorSubject (always has current value)
  incrementBehavior() {
    this.behaviorSubject$.next(this.behaviorSubject$.value + 1);
  }

  // ReplaySubject (replays last N values)
  emitToReplay() {
    const msg = `Replay ${Date.now()}`;
    this.replaySubject$.next(msg);
  }

  subscribeToReplay() {
    this.replaySubject$.pipe(
      take(3),
      takeUntil(this.destroy$)
    ).subscribe(msg => {
      this.replayMessages.push(`Got: ${msg}`);
    });
  }

  // Search simulation
  onSearch(term: string) {
    this.searchTerm$.next(term);
  }

  // Operators demo
  runOperators() {
    this.operatorResults = [];

    of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).pipe(
      filter(x => x % 2 === 0),  // only even numbers
      map(x => x * x),            // square them
      take(3)                     // take first 3
    ).subscribe(val => {
      this.operatorResults.push(val);
    });
  }

  // switchMap vs mergeMap demo
  switchMapDemo() {
    console.log('switchMap: cancels previous observable');
    of('A', 'B', 'C').pipe(
      switchMap(letter => interval(1000).pipe(
        take(3),
        map(i => `${letter}${i}`)
      ))
    ).subscribe(val => console.log('switchMap:', val));
  }

  mergeMapDemo() {
    console.log('mergeMap: runs all observables in parallel');
    of('A', 'B', 'C').pipe(
      mergeMap(letter => interval(1000).pipe(
        take(3),
        map(i => `${letter}${i}`)
      ))
    ).subscribe(val => console.log('mergeMap:', val));
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

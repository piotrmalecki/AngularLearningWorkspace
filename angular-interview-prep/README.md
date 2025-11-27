# Angular Interview Prep 🚀

A comprehensive Angular project demonstrating key concepts for technical interviews. This project covers all major Angular patterns and features with working examples.

## 📚 Topics Covered

### 1. Smart/Dumb Components Pattern
- **Location**: `/smart-dumb`
- Container (Smart) components handle business logic and data fetching
- Presentational (Dumb) components receive data via `@Input` and emit events via `@Output`
- Demonstrates proper data flow and component communication

### 2. Content Projection
- **Location**: `/content-projection`
- Single-slot projection with `<ng-content>`
- Multi-slot projection using `select` attribute
- Flexible component composition patterns

### 3. ViewChild & ViewChildren
- **Location**: `/viewchild`
- Access child components with `@ViewChild(Component)`
- Access DOM elements with `@ViewChild(ElementRef)`
- Call child component methods from parent
- DOM manipulation examples

### 4. Custom Directives
- **Location**: `/directives`
- **Attribute Directive**: `appHighlight` - changes background color on hover
- **Structural Directive**: `appUnless` - opposite of `*ngIf`
- Demonstrates `@HostListener`, `ElementRef`, `TemplateRef`, and `ViewContainerRef`

### 5. Reactive Forms
- **Location**: `/reactive-forms`
- `FormBuilder` for creating forms programmatically
- Built-in validators (`required`, `email`, `min`, `max`, `minLength`)
- Nested `FormGroup` for complex form structures
- `FormArray` for dynamic form controls
- Form validation and error display

### 6. Change Detection
- **Location**: `/change-detection`
- `ChangeDetectionStrategy.OnPush` for performance
- `ChangeDetectorRef` methods:
  - `markForCheck()` - schedules change detection
  - `detectChanges()` - runs change detection immediately
  - `detach()` - removes from change detection tree
  - `reattach()` - re-adds to change detection tree

### 7. NgZone
- **Location**: `/ngzone`
- `runOutsideAngular()` - execute code without triggering change detection
- `run()` - re-enter Angular zone and trigger change detection
- Performance optimization for heavy computations
- Use cases: WebSocket handlers, third-party library callbacks

### 8. Route Guards
- **Location**: `/protected`
- `CanActivate` guard implementation
- Authentication/authorization patterns
- Functional guard syntax (Angular 14+)
- Login/logout simulation

### 9. Dependency Injection (DI)
- **Location**: `/di`
- **Key Concepts**:
  - `useValue` - provide existing object instance
  - `useFactory` - create instance via factory function
  - `multi: true` - multiple providers for same token (array injection)
  - `InjectionToken` - type-safe tokens for non-class dependencies
- Check `src/app/di/logger.providers.ts` for provider configuration
- Check `src/app/app.config.ts` for how providers are registered

### 10. RxJS & Observables
- **Location**: `/rxjs`
- Core concepts: `Observable`, `Observer`, `Subscription`
- Key operators: `map`, `filter`, `switchMap`, `mergeMap`, `debounceTime`, `distinctUntilChanged`
- Subjects: `Subject`, `BehaviorSubject`, `ReplaySubject` and when to use each
- Best practices: prefer `async` pipe, avoid manual subscription leaks, use `takeUntil`/`take`/`first` for cleanup

### 11. Lifecycle Hooks
- **Location**: `/lifecycle`
- Demonstrates hook order and usage: `ngOnChanges`, `ngOnInit`, `ngDoCheck`, `ngAfterContentInit`, `ngAfterContentChecked`, `ngAfterViewInit`, `ngAfterViewChecked`, `ngOnDestroy`
- Common use cases: initialization, cleanup, change detection debugging

### 12. Pipes (Built-in & Custom)
- **Location**: `/pipes`
- Built-in pipes: `date`, `currency`, `percent`, `json`, `async`
- Create custom pipes and understand pure vs impure pipes and performance implications

### 13. HTTP Client & Interceptors
- **Location**: `/http`
- Use `HttpClient` for REST calls (GET/POST/PUT/DELETE)
- Interceptors for adding auth headers, logging, retry/backoff and global error handling
- Techniques for error handling and typing responses with interfaces

### 14. State Management (Service-based)
- **Location**: `/state`
- Simple patterns using `BehaviorSubject`/`ReplaySubject` for local app state
- When to consider NgRx/SignalStore/Zustand-style libraries vs simple service-based state
- Concepts: immutability, selectors, actions, effect-like side-effects

### 15. Lazy Loading & Feature Modules
- **Location**: `/lazy`
- Configure routes to lazy-load feature modules to reduce initial bundle size
- Module boundaries, providers scope, and preloading strategies

### 16. Template Syntax & Advanced Bindings
- **Location**: `/templates`
- Property binding, event binding, two-way binding (`[(ngModel)]`), template reference variables, structural directive syntax (`*ngIf; else`, `*ngFor; trackBy`)
- `ngTemplateOutlet` and reusable template blocks

### 17. Performance Optimization
- **Location**: `/performance`
- Techniques: `trackBy` for lists, `OnPush` change detection, pure pipes, lazy loading, code-splitting, preloading strategies, virtual scrolling
- Measuring performance: Chrome DevTools, Lighthouse, Angular DevTools

### 18. Testing (Unit & E2E)
- **Location**: `/testing`
- Unit testing components/services with Jasmine/Karma or Jest
- Component testing with TestBed, shallow tests, and harnesses
- E2E testing using Playwright or Cypress

### 19. Accessibility (a11y) & Internationalization (i18n)
- **Location**: `/accessibility` and `/i18n`
- Accessibility basics: semantic HTML, ARIA roles, keyboard navigation, screen reader testing
- Angular i18n strategies, runtime vs compile-time translation, `@angular/localize`

### 20. Security Best Practices
- **Location**: `/security`
- Avoiding XSS: use Angular template binding, sanitize HTML if necessary
- Handling authentication tokens securely, using HttpOnly cookies where possible
- Content Security Policy (CSP) basics and input validation


## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

```bash
cd angular-interview-prep
npm install
```

### Run Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/` in your browser.

## 📁 Project Structure

```
src/app/
├── components/
│   ├── smart-dumb/          # Smart/Dumb pattern
│   ├── content-projection/  # ng-content examples
│   ├── viewchild/          # ViewChild/ViewChildren
│   ├── directives/         # Custom directives demo
│   ├── reactive-forms/     # Reactive forms
│   ├── change-detection/   # ChangeDetectorRef
│   ├── ngzone/            # NgZone examples
│   ├── guards/            # Protected route
│   ├── di/                # DI examples
│   └── home/              # Navigation home page
├── directives/
│   ├── highlight.ts       # Attribute directive
│   └── unless.ts          # Structural directive
├── guards/
│   └── auth-guard.ts      # CanActivate guard
├── services/
│   ├── user.ts            # User service
│   └── logger.ts          # Logger service
├── di/
│   └── logger.providers.ts # DI provider configurations
├── app.routes.ts          # Route definitions
└── app.config.ts          # App configuration & providers
```

## 🎯 Key Interview Topics

### Data Flow
- Unidirectional data flow (parent → child via @Input)
- Event emission (child → parent via @Output)
- Service-based communication for sibling components

### Change Detection
- Default vs OnPush strategy
- Manual change detection control
- Zone.js and its role
- Performance optimization techniques

### Dependency Injection
- Hierarchical injection system
- Provider types: useClass, useValue, useFactory, useExisting
- InjectionToken for non-class dependencies
- Multi-providers for plugin architectures

### Forms
- Reactive vs Template-driven forms
- Form validation strategies
- Dynamic form controls
- Custom validators

### Routing
- Route guards (CanActivate, CanDeactivate, Resolve)
- Lazy loading
- Route parameters and query params
- Child routes

## 💡 Interview Tips

1. **Smart/Dumb Pattern**: Explain separation of concerns, testability benefits, and reusability
2. **Content Projection**: Discuss component composition and creating flexible, reusable components
3. **Change Detection**: Know the difference between Default and OnPush strategies
4. **NgZone**: Explain when and why to run code outside Angular's zone
5. **DI**: Understand provider scopes, hierarchical injection, and multi-providers
6. **Forms**: Be ready to discuss validation strategies and form state management

## 📖 Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular CLI Documentation](https://angular.dev/tools/cli)
- [RxJS Documentation](https://rxjs.dev)

## 🧪 Testing

```bash
npm test
```

## 🏗️ Build

```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

---

**Good luck with your interviews! 🎉**

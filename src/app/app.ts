import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

function resolveRobotsMeta(snapshot: ActivatedRouteSnapshot): string | null {
  let robots: string | null = null;
  let current: ActivatedRouteSnapshot | null = snapshot;

  while (current !== null) {
    const candidate = current.data['robots'];
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      robots = candidate.trim();
    }
    current = current.firstChild;
  }

  return robots;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        const robots = resolveRobotsMeta(this.router.routerState.snapshot.root);
        if (robots !== null) {
          this.meta.updateTag({ name: 'robots', content: robots });
        } else {
          this.meta.removeTag("name='robots'");
        }
      });
  }
}

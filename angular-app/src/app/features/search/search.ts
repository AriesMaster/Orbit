import { afterNextRender, Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideSearch, LucideFolderKanban, LucideListChecks, LucideArrowRight } from '@lucide/angular';
import { WorkspaceStore } from '../../core/workspace/workspace-store';
import { searchWorkspace } from './search-data';

@Component({
  selector: 'orbit-search',
  imports: [RouterLink, LucideSearch, LucideFolderKanban, LucideListChecks, LucideArrowRight],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  private readonly store = inject(WorkspaceStore);
  private readonly searchInput = viewChild.required<ElementRef<HTMLInputElement>>('searchInput');
  protected readonly query = signal('');
  protected readonly results = computed(() => searchWorkspace(this.store.projects, this.store.tasks(), this.query()));
  protected readonly count = computed(() => this.results().projects.length + this.results().tasks.length);
  constructor() { afterNextRender(() => this.searchInput().nativeElement.focus()); }
  protected projectName(id: string): string { return this.store.projects.find(project => project.id === id)?.name ?? id; }
}

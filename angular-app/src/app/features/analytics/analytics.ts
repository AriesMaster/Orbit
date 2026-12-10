import { DOCUMENT } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { BarChart, PieChart } from 'echarts/charts';
import { GridComponent, TooltipComponent } from 'echarts/components';
import { SVGRenderer } from 'echarts/renderers';
import type { EChartsCoreOption } from 'echarts/core';
import { WorkspaceStore } from '../../core/workspace/workspace-store';
import { DEMO_DATE } from '../../core/workspace/demo-data';
import { ThemeService } from '../../core/theme/theme';
import { MetricCard } from '../../shared/ui/metric-card/metric-card';
import { analyze } from './analytics-data';

echarts.use([BarChart, PieChart, GridComponent, TooltipComponent, SVGRenderer]);

@Component({
  selector: 'orbit-analytics',
  imports: [NgxEchartsDirective, MetricCard],
  providers: [provideEchartsCore({ echarts })],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics {
  protected readonly store = inject(WorkspaceStore);
  private readonly appearance = inject(ThemeService);
  private readonly media = inject(DOCUMENT).defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly systemDark = signal(this.media?.matches ?? false);
  private readonly reducedMedia = inject(DOCUMENT).defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
  private readonly reducedMotion = signal(this.reducedMedia?.matches ?? false);
  protected readonly project = signal('all');
  protected readonly initOptions = { renderer: 'svg' as const };
  protected readonly data = computed(() => analyze(
    this.store.projects.filter(item => this.project() === 'all' || item.id === this.project()),
    this.store.tasks().filter(item => this.project() === 'all' || item.projectId === this.project()), DEMO_DATE,
  ));
  private readonly dark = computed(() => this.appearance.theme() === 'dark' || (this.appearance.theme() === 'system' && this.systemDark()));
  private readonly palette = computed(() => this.dark()
    ? { text: '#B0B5BE', grid: '#3A3A3A', blue: '#8AB8FF', green: '#82E3AD', red: '#FF9EAB', amber: '#FFD08A', gray: '#7C838F' }
    : { text: '#515966', grid: '#D4D7DC', blue: '#0055CC', green: '#16653C', red: '#B42336', amber: '#8A5008', gray: '#767D88' });
  protected readonly statusChart = computed<EChartsCoreOption>(() => {
    const p = this.palette();
    return { animation: !this.reducedMotion(), color: [p.gray, p.blue, p.red, p.green], tooltip: { trigger: 'item', renderMode: 'richText' },
      series: [{ type: 'pie', radius: ['52%', '78%'], label: { show: false }, data: this.data().statuses, stillShowZeroSum: false }] };
  });
  protected readonly projectChart = computed<EChartsCoreOption>(() => {
    const p = this.palette();
    return { ...this.axes(this.data().projects.map(item => item.name)), color: [p.green, p.blue],
      series: [{ name: 'Done', type: 'bar', stack: 'tasks', data: this.data().projects.map(item => item.done) },
        { name: 'Open', type: 'bar', stack: 'tasks', data: this.data().projects.map(item => item.open) }] };
  });
  protected readonly priorityChart = computed<EChartsCoreOption>(() => {
    const p = this.palette();
    return { ...this.axes(this.data().priorities.map(item => item.name)),
      series: [{ name: 'Open tasks', type: 'bar', data: this.data().priorities.map((item, i) => ({ value: item.value, itemStyle: { color: [p.gray, p.blue, p.amber, p.red][i] } })) }] };
  });
  protected readonly deadlineChart = computed<EChartsCoreOption>(() => {
    const p = this.palette();
    return { ...this.axes(this.data().deadlines.map(item => item.name)),
      series: [{ name: 'Open tasks', type: 'bar', data: this.data().deadlines.map((item, i) => ({ value: item.value, itemStyle: { color: [p.red, p.amber, p.blue][i] } })) }] };
  });

  constructor() {
    const darkChange = (event: MediaQueryListEvent) => this.systemDark.set(event.matches);
    const motionChange = (event: MediaQueryListEvent) => this.reducedMotion.set(event.matches);
    this.media?.addEventListener('change', darkChange);
    this.reducedMedia?.addEventListener('change', motionChange);
    inject(DestroyRef).onDestroy(() => {
      this.media?.removeEventListener('change', darkChange);
      this.reducedMedia?.removeEventListener('change', motionChange);
    });
  }

  private axes(labels: string[]): EChartsCoreOption {
    const p = this.palette();
    return { animation: !this.reducedMotion(), tooltip: { trigger: 'axis', renderMode: 'richText' },
      grid: { left: 12, right: 12, top: 16, bottom: 12, containLabel: true },
      xAxis: { type: 'value', minInterval: 1, axisLabel: { color: p.text }, splitLine: { lineStyle: { color: p.grid } } },
      yAxis: { type: 'category', data: labels, axisLabel: { color: p.text, width: 110, overflow: 'truncate' }, axisTick: { show: false }, axisLine: { show: false } } };
  }
}

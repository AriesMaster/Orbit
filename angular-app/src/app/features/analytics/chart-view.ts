import { Component, input } from '@angular/core';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { BarChart, PieChart } from 'echarts/charts';
import { GridComponent, TooltipComponent } from 'echarts/components';
import { SVGRenderer } from 'echarts/renderers';
import type { EChartsCoreOption } from 'echarts/core';

echarts.use([BarChart, PieChart, GridComponent, TooltipComponent, SVGRenderer]);

@Component({
  selector: 'orbit-chart-view',
  imports: [NgxEchartsDirective],
  providers: [provideEchartsCore({ echarts })],
  template: '<div echarts [options]="options()" [initOpts]="initOptions" class="chart" aria-hidden="true"></div>',
  styles: ':host { display:block; } .chart { width:100%; height:245px; }',
})
export class ChartView {
  readonly options = input.required<EChartsCoreOption>();
  protected readonly initOptions = { renderer: 'svg' as const };
}

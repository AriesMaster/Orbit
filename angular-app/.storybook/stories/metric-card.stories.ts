import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MetricCard } from '../../src/app/shared/ui/metric-card/metric-card';

type Args = { label: string; value: number; detail: string; attention: boolean };
const meta: Meta<Args> = {
  title: 'Orbit / Metric card',
  component: MetricCard,
  args: { label: 'Active projects', value: 3, detail: 'Projects with open work', attention: false },
  render: args => ({
    props: args,
    template: '<div style="max-width: 320px"><orbit-metric-card [label]="label" [value]="value" [detail]="detail" [attention]="attention" /></div>',
  }),
};
export default meta;
type Story = StoryObj<Args>;
export const Default: Story = {};
export const Attention: Story = { args: { label: 'Overdue tasks', value: 1, detail: 'Past demo date', attention: true } };
export const NoOverdueTasks: Story = { args: { label: 'Overdue tasks', value: 0, detail: 'Past demo date', attention: true } };
export const LargeValue: Story = { args: { label: 'Completed tasks', value: 1200, detail: 'Total completed' } };

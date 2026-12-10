import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { NzButtonModule } from 'ng-zorro-antd/button';

type Args = { label: string; disabled: boolean; variant: 'primary' | 'secondary' | 'danger' };
const meta: Meta<Args> = {
  title: 'Orbit / Buttons',
  decorators: [moduleMetadata({ imports: [NzButtonModule] })],
  args: { label: 'Create task', disabled: false, variant: 'primary' },
  argTypes: { variant: { control: 'select', options: ['primary', 'secondary', 'danger'] } },
  render: args => ({
    props: args,
    template: '<button nz-button [nzType]="variant === \'primary\' ? \'primary\' : \'default\'" type="button" [class.orbit-primary]="variant === \'primary\'" [class.orbit-view]="variant === \'secondary\'" [class.orbit-danger]="variant === \'danger\'" [disabled]="disabled">{{ label }}</button>',
  }),
};
export default meta;
type Story = StoryObj<Args>;
export const Primary: Story = {};
export const Secondary: Story = { args: { label: 'Cancel', variant: 'secondary' } };
export const Destructive: Story = { args: { label: 'Delete task', variant: 'danger' } };
export const Disabled: Story = { args: { disabled: true } };

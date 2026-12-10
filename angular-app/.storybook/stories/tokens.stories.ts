import type { Meta, StoryObj } from '@storybook/angular-vite';

const meta: Meta = {
  title: 'Orbit / Design tokens',
  parameters: { controls: { disable: true } },
};
export default meta;
type Story = StoryObj;
export const Palette: Story = {
  render: () => ({
    props: { tokens: ['canvas', 'surface', 'text', 'text-muted', 'primary', 'accent-surface', 'success', 'warning', 'danger', 'border', 'focus', 'control-border'] },
    template: '<section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px">@for (token of tokens; track token) { <div style="border:1px solid var(--orbit-border);border-radius:8px;padding:12px"><div [style.background]="\'var(--orbit-\' + token + \')\'" style="height:56px;border:1px solid var(--orbit-border);border-radius:4px"></div><p>{{ token }}</p><small>--orbit-{{ token }}</small></div> }</section>',
  }),
};
export const Typography: Story = {
  render: () => ({ template: '<section style="display:grid;gap:16px"><div style="font-size:40px;font-weight:700">Workspace overview</div><h1 style="font-size:32px">Project management</h1><h2 style="font-size:24px">Project progress</h2><h3 style="font-size:20px">Needs attention</h3><p style="font-size:16px">Organize your work and track deadlines.</p><p style="font-size:14px;color:var(--orbit-text-muted)">Demo snapshot · 12 tasks</p><small style="font-size:12px">WORKSPACE / OVERVIEW</small></section>' }),
};

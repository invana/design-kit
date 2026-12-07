import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FEATURES, type Feature } from '@invana/ui';

/**
 * The five core features, each as its three numbered pointers beside an inert example of the real
 * thing. Pointer 1 names the part marked 1, and so on. Studio's Welcome wizard and the Invana
 * website draw these same five.
 */
function Walkthrough({ feature }: { feature: Feature }) {
  const { title, where, what, pointers, Example } = feature;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {where}
        </span>
        <h2 className="text-2xl font-medium">{title}</h2>
        <p className="text-muted-foreground">{what}</p>
        <ol className="flex flex-col gap-3">
          {pointers.map((p, i) => (
            <li key={p.name} className="flex gap-3">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <span>
                <span className="font-semibold">{p.name}</span> {p.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <Example />
    </div>
  );
}

const meta = {
  title: 'Others/FeatureExamples',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const story = (id: string): Story => ({
  render: () => <Walkthrough feature={FEATURES.find((f) => f.id === id)!} />,
});

export const GovernedAccess = story('governed-access');
export const GraphDatabase = story('graph-database');
export const OntologyEditor = story('ontology-editor');
export const Assistant = story('assistant');
export const Observability = story('observability');

import { Fragment } from "react";

export function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <ol
      aria-label="Architecture"
      className="flex flex-wrap items-center gap-2 font-mono text-xs"
    >
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && (
            <li aria-hidden className="text-muted-foreground">
              →
            </li>
          )}
          <li className="border border-border px-2 py-1">{step}</li>
        </Fragment>
      ))}
    </ol>
  );
}

// Example component for vertical slicing structure
// Each feature contains its own components, hooks, services, and types

export interface ExampleComponentProps {
  title: string;
}

export function ExampleComponent({ title }: ExampleComponentProps) {
  return (
    <div>
      <h2>{title}</h2>
      <p>This is an example component in a vertical slice.</p>
    </div>
  );
}

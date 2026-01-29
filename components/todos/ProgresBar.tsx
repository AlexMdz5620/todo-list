interface ProgresBarProps {
  completedCount: number;
  todoLength: number | undefined;
}

export default function ProgresBar({
  completedCount,
  todoLength = 0,
}: ProgresBarProps) {
  return (
    <div className="mt-8 rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Progress</span>
        <span className="text-sm font-medium text-foreground">
          {Math.round((completedCount / todoLength) * 100)}%
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full bg-foreground transition-all duration-300"
          style={{
            width: `${(completedCount / todoLength) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

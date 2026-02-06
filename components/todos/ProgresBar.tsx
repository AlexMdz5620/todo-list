interface ProgresBarProps {
  completedCount: number;
  todoLength: number;
  maxLimit: number;
  isPro: boolean;
}

export default function ProgresBar({
  completedCount,
  todoLength,
  maxLimit,
  isPro,
}: ProgresBarProps) {
  // Calculamos el porcentaje de tareas completadas respecto al total actual
  const completionPercentage =
    todoLength > 0 ? Math.round((completedCount / todoLength) * 100) : 0;

  return (
    <div className="mt-8 rounded-lg border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">
            {isPro
              ? "Unlimited Tasks"
              : `Limit: ${todoLength} / ${maxLimit} tasks`}
          </span>
          <span className="text-xs text-muted-foreground">
            {completedCount} completed of {todoLength} active
          </span>
        </div>

        {/* <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
          {completionPercentage}% done
        </span> */}
      </div>

      {/* Barra de progreso visual */}
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full transition-all duration-500 ease-out ${
            isPro ? "bg-indigo-500" : "bg-foreground"
          }`}
          style={{
            width: `${completionPercentage}%`,
          }}
        />
      </div>

      {!isPro && (
        <p className="mt-2 text-[10px] text-muted-foreground text-right uppercase tracking-wider">
          {maxLimit - todoLength} slots remaining
        </p>
      )}
    </div>
  );
}

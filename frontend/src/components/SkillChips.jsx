import { Badge } from "./ui/UiComponents";

export function SkillChips({ items, tone = "success", emptyLabel = "None" }) {
  if (!items || items.length === 0) {
    return <span className="muted">{emptyLabel}</span>;
  }
  return (
    <div className="chip-row">
      {items.map((item) => (
        <Badge key={item} tone={tone}>
          {item}
        </Badge>
      ))}
    </div>
  );
}

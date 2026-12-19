import { STAGE_COLORS } from "../utils/constants";
import { Badge } from "./ui/UiComponents";

export function StatusBadge({ stage }) {
  return <Badge tone={STAGE_COLORS[stage] || "neutral"}>{stage}</Badge>;
}

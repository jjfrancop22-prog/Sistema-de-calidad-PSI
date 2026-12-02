export function effectiveRow(row,change){return change?{...row,...change.replacement,originalDue:row.due,originalParameter:row.parameter,modification:change}:row;}

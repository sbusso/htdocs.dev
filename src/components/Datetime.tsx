import { LOCALE } from "@config";

export interface Props {
  datetime: string | Date;
  size?: "sm" | "lg";
  className?: string;
  revised?: boolean;
}

export default function Datetime({
  datetime,
  size = "sm",
  className,
  revised,
}: Props) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <time
        dateTime={
          typeof datetime === "string" ? datetime : datetime.toISOString()
        }
        className="datetime-text"
        style={{
          fontFamily: '"JetBrains Mono Variable", monospace',
          fontSize: size === "sm" ? "0.72rem" : "0.78rem",
          fontWeight: 500,
          color: "var(--text-muted)",
          letterSpacing: "0.03em",
          textTransform: "uppercase" as const,
        }}
      >
        {revised ? "Updated " : <span className="sr-only">Published </span>}
        <FormattedDatetime datetime={datetime} />
      </time>
    </div>
  );
}

const FormattedDatetime = ({ datetime }: { datetime: string | Date }) => {
  const myDatetime = new Date(
    typeof datetime === "string" ? datetime.slice(0, 10) : datetime
  );

  const date = myDatetime.toLocaleDateString(LOCALE[0] || "en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return <>{date}</>;
};

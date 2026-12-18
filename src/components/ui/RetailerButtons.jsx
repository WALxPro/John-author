import Button from "./Button";
import { LINKS, RETAILERS } from "@/config/links";

export default function RetailerButtons() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-stagger>
      {RETAILERS.map(({ key, label }) => {
        return (
          <Button
            key={key}
            href={LINKS.retailers[key]}
            variant="primary"
            className="w-full justify-center"
          >
            Buy on {label}
          </Button>
        );
      })}
    </div>
  );
}

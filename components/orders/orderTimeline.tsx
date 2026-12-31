

import { IOrderTimelineEvent, OrderTimelineStatus } from "@/constants/mockOrder";
import { Check } from "lucide-react";

interface OrderTimelineProps {
  events: IOrderTimelineEvent[];
}

const STEPS: {
  status: OrderTimelineStatus;
  label: string;
}[] = [
  { status: "confirmed", label: "Confirmed" },
  { status: "packed", label: "Packed" },
  { status: "in_transit", label: "In Transit" },
  { status: "delivered", label: "Delivered" },
];

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
  }).format(new Date(date));

export default function OrderTimeline({
  events,
}: OrderTimelineProps) {
  return (
    <div className="grid grid-cols-4">
      {STEPS.map((step, index) => {
        const event = events.find(
          (item) => item.status === step.status,
        );

        const isCompleted = Boolean(event);
        const isLast = index === STEPS.length - 1;

        return (
          <div key={step.status} className="min-w-0">
            <div className="flex items-center">
              <div
                className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-full border ${
                  isCompleted
                    ? "border-primary bg-primary text-white"
                    : "border-outline-variant bg-surface text-secondary"
                }`}
              >
                {isCompleted ? (
                  <Check size={12} strokeWidth={2} />
                ) : (
                  <span className="text-[9px]">
                    {index + 1}
                  </span>
                )}
              </div>

              {!isLast && (
                <div
                  className={`h-px flex-1 ${
                    events.some(
                      (item) =>
                        STEPS.findIndex(
                          (s) => s.status === item.status,
                        ) > index,
                    )
                      ? "bg-primary"
                      : "bg-outline-variant"
                  }`}
                />
              )}
            </div>
            <div className="mt-2 pr-1">
              <p
                className={`text-[10px] font-semibold sm:text-[11px] ${
                  isCompleted ? "text-primary" : "text-secondary"
                }`}
              >
                {step.label}
              </p>

              <p className="mt-1 text-[9px] text-secondary sm:text-[10px]">
                {event ? formatDate(event.date) : "Pending"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

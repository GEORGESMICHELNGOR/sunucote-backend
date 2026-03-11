"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "./utils";
import { buttonVariants } from "./button";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "p-4 w-full max-w-[420px] mx-auto rounded-xl bg-white shadow-md",
        className
      )}
      classNames={{
        months: "flex flex-col md:flex-row gap-4",
        month: "flex flex-col gap-4 w-full",
        caption: "flex justify-center pt-2 relative items-center",
        caption_label: "text-base font-semibold",

        nav: "flex items-center gap-2",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-8 w-8 bg-transparent p-0 opacity-70 hover:opacity-100"
        ),

        nav_button_previous: "absolute left-2",
        nav_button_next: "absolute right-2",

        table: "w-full border-collapse",
        head_row: "flex justify-between",
        head_cell:
          "text-muted-foreground w-9 text-xs md:text-sm font-medium text-center",

        row: "flex w-full justify-between mt-2",

        cell: cn(
          "relative text-center text-sm focus-within:z-20",
          props.mode === "range"
            ? "[&:has(>.day-range-end)]:rounded-r-md [&:has(>.day-range-start)]:rounded-l-md"
            : "[&:has([aria-selected])]:rounded-md"
        ),

        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 md:h-10 md:w-10 rounded-lg font-normal transition hover:bg-blue-100"
        ),

        day_selected:
          "bg-blue-600 text-white hover:bg-blue-600 hover:text-white",

        day_today: "border border-blue-500",

        day_outside: "text-gray-400",

        day_disabled: "text-gray-300 opacity-50",

        day_range_middle:
          "aria-selected:bg-blue-100 aria-selected:text-blue-900",

        day_hidden: "invisible",

        ...classNames,
      }}

      components={{
        Chevron: ({ orientation, className, ...props }) =>
          orientation === "left" ? (
            <ChevronLeft className={cn("w-4 h-4", className)} {...props} />
          ) : (
            <ChevronRight className={cn("w-4 h-4", className)} {...props} />
          ),
      }}

      {...props}
    />
  );
}

export { Calendar };
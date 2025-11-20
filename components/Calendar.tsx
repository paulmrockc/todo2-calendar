"use client";

import React from "react";
import { Task } from "@/types/task";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarProps {
  tasks: Task[];
}

// Priority color configuration for calendar
const priorityColors = {
  low: {
    active: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-l-2 border-l-blue-500",
    completed: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 line-through border-l-2 border-l-blue-500",
  },
  medium: {
    active: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-l-2 border-l-yellow-500",
    completed: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 line-through border-l-2 border-l-yellow-500",
  },
  high: {
    active: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-l-2 border-l-red-500",
    completed: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 line-through border-l-2 border-l-red-500",
  },
};

export function Calendar({ tasks }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const rows: Date[][] = [];
  let days: Date[] = [];
  let day = startDate;

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      days.push(day);
      day = addDays(day, 1);
    }
    rows.push(days);
    days = [];
  }

  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) =>
      isSameDay(new Date(task.createdAt), date)
    );
  };

  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const today = () => {
    setCurrentMonth(new Date());
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={today}>
            Today
          </Button>
          <Button variant="outline" size="icon" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="p-4">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="text-center text-sm font-semibold text-slate-600 dark:text-slate-400 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="space-y-2">
          {rows.map((week, weekIdx) => (
            <div key={weekIdx} className="grid grid-cols-7 gap-2">
              {week.map((day, dayIdx) => {
                const tasksOnDay = getTasksForDate(day);
                const isCurrentMonth = isSameMonth(day, monthStart);
                const isToday = isSameDay(day, new Date());

                return (
                  <div
                    key={dayIdx}
                    className={`
                      min-h-[80px] p-2 rounded-lg border transition-colors
                      ${isCurrentMonth
                        ? "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
                        : "bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800"
                      }
                      ${isToday ? "ring-2 ring-blue-500" : ""}
                    `}
                  >
                    <div className="flex flex-col h-full">
                      <span
                        className={`
                          text-sm font-medium mb-1
                          ${isCurrentMonth
                            ? "text-slate-900 dark:text-slate-100"
                            : "text-slate-400 dark:text-slate-600"
                          }
                          ${isToday ? "text-blue-600 dark:text-blue-400 font-bold" : ""}
                        `}
                      >
                        {format(day, dateFormat)}
                      </span>

                      {tasksOnDay.length > 0 && (
                        <div className="flex-1 space-y-1">
                          {tasksOnDay.slice(0, 2).map((task) => {
                            const colorClass = task.completed
                              ? priorityColors[task.priority].completed
                              : priorityColors[task.priority].active;

                            return (
                              <div
                                key={task.id}
                                className={`text-xs p-1 rounded truncate ${colorClass}`}
                                title={`${task.title} (${task.priority} priority)`}
                              >
                                {task.title}
                              </div>
                            );
                          })}
                          {tasksOnDay.length > 2 && (
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              +{tasksOnDay.length - 2} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Card>

      {/* Legend */}
      <div className="space-y-2">
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          Priority Legend:
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded bg-blue-100 dark:bg-blue-900/30 border-l-2 border-l-blue-500"></div>
            <span>Low Priority</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded bg-yellow-100 dark:bg-yellow-900/30 border-l-2 border-l-yellow-500"></div>
            <span>Medium Priority</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded bg-red-100 dark:bg-red-900/30 border-l-2 border-l-red-500"></div>
            <span>High Priority</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700"></div>
            <span>Completed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Task, Priority } from "@/types/task";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  format,
  startOfWeek,
  addDays,
  addWeeks,
  subWeeks,
  isSameDay,
  parse,
  setHours,
  setMinutes,
} from "date-fns";
import { ChevronLeft, ChevronRight, Clock, Grip } from "lucide-react";

interface WeeklyCalendarProps {
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
}

// Priority colors
const priorityColors = {
  low: "bg-blue-500/90 hover:bg-blue-600 border-blue-600",
  medium: "bg-yellow-500/90 hover:bg-yellow-600 border-yellow-600",
  high: "bg-red-500/90 hover:bg-red-600 border-red-600",
};

// Time slots (hours of the day)
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 0; hour < 24; hour++) {
    slots.push(`${hour.toString().padStart(2, "0")}:00`);
  }
  return slots;
};

export function WeeklyCalendar({ tasks, onUpdateTask }: WeeklyCalendarProps) {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Get week days
  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 0 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  // Time slots (8 AM to 10 PM for better view)
  const timeSlots = generateTimeSlots().slice(8, 22);

  const nextWeek = () => setCurrentWeek(addWeeks(currentWeek, 1));
  const prevWeek = () => setCurrentWeek(subWeeks(currentWeek, 1));
  const goToToday = () => setCurrentWeek(new Date());

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id);
    if (task) setActiveTask(task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const taskId = active.id as string;
      const dropData = over.id as string;
      const [dateStr, time] = dropData.split("_");

      if (dateStr && time) {
        const newDate = parse(dateStr, "yyyy-MM-dd", new Date());
        onUpdateTask(taskId, {
          scheduledDate: newDate,
          scheduledTime: time,
        });
      }
    }

    setActiveTask(null);
  };

  const getTasksForSlot = (date: Date, time: string) => {
    return tasks.filter((task) => {
      if (!task.scheduledDate || !task.scheduledTime) return false;
      return isSameDay(new Date(task.scheduledDate), date) && task.scheduledTime === time;
    });
  };

  const getUnscheduledTasks = () => {
    return tasks.filter((task) => !task.scheduledDate || !task.scheduledTime);
  };

  const calculateTaskHeight = (duration: number = 60) => {
    // Each hour is 80px, so calculate proportionally
    return (duration / 60) * 80;
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            {format(weekStart, "MMMM yyyy")}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Week of {format(weekStart, "MMM d")} - {format(addDays(weekStart, 6), "MMM d")}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={goToToday}>
            Today
          </Button>
          <Button variant="outline" size="icon" onClick={prevWeek}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextWeek}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4">
          {/* Unscheduled Tasks Sidebar */}
          <Card className="w-64 p-4 flex-shrink-0">
            <h3 className="font-semibold text-slate-900 dark:text-slate-50 mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Unscheduled Tasks
            </h3>
            <div className="space-y-2">
              {getUnscheduledTasks().map((task) => (
                <TaskCard key={task.id} task={task} isDragging={false} />
              ))}
              {getUnscheduledTasks().length === 0 && (
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">
                  All tasks scheduled!
                </p>
              )}
            </div>
          </Card>

          {/* Weekly Grid */}
          <Card className="flex-1 overflow-auto">
            <div className="min-w-[800px]">
              {/* Day Headers */}
              <div className="grid grid-cols-8 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 sticky top-0 z-10">
                <div className="p-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Time
                </div>
                {weekDays.map((day) => {
                  const isToday = isSameDay(day, new Date());
                  return (
                    <div
                      key={day.toISOString()}
                      className={`p-3 text-center border-l border-slate-200 dark:border-slate-700 ${
                        isToday ? "bg-blue-50 dark:bg-blue-900/20" : ""
                      }`}
                    >
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {format(day, "EEE")}
                      </div>
                      <div
                        className={`text-lg font-semibold ${
                          isToday
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-slate-900 dark:text-slate-50"
                        }`}
                      >
                        {format(day, "d")}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Time Slots Grid */}
              <div className="relative">
                {timeSlots.map((time) => (
                  <div
                    key={time}
                    className="grid grid-cols-8 border-b border-slate-200 dark:border-slate-700"
                  >
                    {/* Time Label */}
                    <div className="p-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      {format(parse(time, "HH:mm", new Date()), "h:mm a")}
                    </div>

                    {/* Day Cells */}
                    {weekDays.map((day) => {
                      const slotId = `${format(day, "yyyy-MM-dd")}_${time}`;
                      const tasksInSlot = getTasksForSlot(day, time);
                      const isToday = isSameDay(day, new Date());

                      return (
                        <DroppableTimeSlot
                          key={slotId}
                          id={slotId}
                          isToday={isToday}
                        >
                          {tasksInSlot.map((task) => (
                            <TaskCard
                              key={task.id}
                              task={task}
                              isDragging={activeTask?.id === task.id}
                            />
                          ))}
                        </DroppableTimeSlot>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <DragOverlay>
          {activeTask && <TaskCard task={activeTask} isDragging overlay />}
        </DragOverlay>
      </DndContext>

      {/* Legend */}
      <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400 items-center">
        <span className="font-medium">Priority:</span>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-blue-500"></div>
          <span>Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-500"></div>
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500"></div>
          <span>High</span>
        </div>
      </div>
    </div>
  );
}

// Droppable Time Slot Component
function DroppableTimeSlot({
  id,
  children,
  isToday,
}: {
  id: string;
  children: React.ReactNode;
  isToday: boolean;
}) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[80px] p-1 border-l border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
        isToday ? "bg-blue-50/30 dark:bg-blue-900/10" : ""
      }`}
    >
      {children}
    </div>
  );
}

// Task Card Component
function TaskCard({
  task,
  isDragging,
  overlay = false,
}: {
  task: Task;
  isDragging: boolean;
  overlay?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const priorityColor = priorityColors[task.priority];

  return (
    <div
      ref={setNodeRef}
      style={overlay ? undefined : style}
      {...attributes}
      {...listeners}
      className={`
        rounded-lg border-l-4 p-2 mb-1 cursor-move shadow-sm
        ${priorityColor}
        ${task.completed ? "opacity-60 line-through" : ""}
        ${isDragging ? "opacity-50" : ""}
        ${overlay ? "shadow-xl rotate-3" : ""}
        text-white transition-all duration-200
      `}
    >
      <div className="flex items-start gap-2">
        <Grip className="h-4 w-4 mt-0.5 flex-shrink-0 opacity-70" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{task.title}</p>
          {task.duration && (
            <p className="text-xs opacity-80 mt-1">
              {task.duration} min
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// Import hooks from dnd-kit
import { useDroppable } from "@dnd-kit/core";
import { useDraggable } from "@dnd-kit/core";

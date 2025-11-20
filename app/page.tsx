"use client";

import { useState } from "react";
import { Task, Priority } from "@/types/task";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WeeklyCalendar } from "@/components/WeeklyCalendar";
import { CheckSquare, CalendarDays, AlertCircle, Minus, ArrowUp, Clock } from "lucide-react";

// Initial mock data with some scheduled tasks
const initialTasks: Task[] = [
  {
    id: "1",
    title: "Welcome to your To-Do app!",
    completed: false,
    priority: "medium",
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Team Meeting - Project Review",
    completed: false,
    priority: "high",
    createdAt: new Date(),
    scheduledDate: new Date(),
    scheduledTime: "10:00",
    duration: 60,
  },
  {
    id: "3",
    title: "Lunch Break",
    completed: false,
    priority: "low",
    createdAt: new Date(),
    scheduledDate: new Date(),
    scheduledTime: "12:00",
    duration: 60,
  },
  {
    id: "4",
    title: "Code Review Session",
    completed: false,
    priority: "high",
    createdAt: new Date(),
    scheduledDate: new Date(),
    scheduledTime: "14:00",
    duration: 90,
  },
  {
    id: "5",
    title: "Check out the drag & drop calendar!",
    completed: false,
    priority: "medium",
    createdAt: new Date(),
  },
];

// Priority configuration
const priorityConfig = {
  low: {
    label: "Low",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    borderColor: "border-l-blue-500",
    icon: Minus,
  },
  medium: {
    label: "Medium",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    borderColor: "border-l-yellow-500",
    icon: AlertCircle,
  },
  high: {
    label: "High",
    color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    borderColor: "border-l-red-500",
    icon: ArrowUp,
  },
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>("medium");
  const [newTaskDate, setNewTaskDate] = useState("");
  const [newTaskTime, setNewTaskTime] = useState("");
  const [newTaskDuration, setNewTaskDuration] = useState("60");

  const addTask = () => {
    if (newTaskTitle.trim() === "") return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      priority: newTaskPriority,
      createdAt: new Date(),
      ...(newTaskDate && { scheduledDate: new Date(newTaskDate) }),
      ...(newTaskTime && { scheduledTime: newTaskTime }),
      ...(newTaskDuration && { duration: parseInt(newTaskDuration) }),
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    setNewTaskPriority("medium");
    setNewTaskDate("");
    setNewTaskTime("");
    setNewTaskDuration("60");
  };

  const toggleTask = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const updateTaskPriority = (taskId: string, priority: Priority) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, priority } : task
      )
    );
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task
      )
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
            To-Do + Calendar
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Drag and drop tasks to schedule them on your weekly calendar
          </p>
        </div>

        <Tabs defaultValue="tasks" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
            <TabsTrigger value="tasks" className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4" />
              Tasks
            </TabsTrigger>
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              Weekly Calendar
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tasks" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Task</CardTitle>
                <CardDescription>
                  Create a new task with priority, date, and time (optional)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Task Title and Priority */}
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="Enter task title..."
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="flex-1"
                    />
                    <Select
                      value={newTaskPriority}
                      onValueChange={(value) => setNewTaskPriority(value as Priority)}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">
                          <div className="flex items-center gap-2">
                            <Minus className="h-4 w-4 text-blue-600" />
                            Low
                          </div>
                        </SelectItem>
                        <SelectItem value="medium">
                          <div className="flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-yellow-600" />
                            Medium
                          </div>
                        </SelectItem>
                        <SelectItem value="high">
                          <div className="flex items-center gap-2">
                            <ArrowUp className="h-4 w-4 text-red-600" />
                            High
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Scheduling Options */}
                  <div className="flex gap-2 items-center">
                    <Clock className="h-4 w-4 text-slate-500" />
                    <Input
                      type="date"
                      value={newTaskDate}
                      onChange={(e) => setNewTaskDate(e.target.value)}
                      className="w-[160px]"
                      placeholder="Date"
                    />
                    <Input
                      type="time"
                      value={newTaskTime}
                      onChange={(e) => setNewTaskTime(e.target.value)}
                      className="w-[120px]"
                      placeholder="Time"
                    />
                    <Select
                      value={newTaskDuration}
                      onValueChange={setNewTaskDuration}
                    >
                      <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="Duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 min</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="90">1.5 hours</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={addTask} className="ml-auto">Add Task</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Tasks</CardTitle>
                <CardDescription>
                  {tasks.length} {tasks.length === 1 ? "task" : "tasks"} total •{" "}
                  {tasks.filter((t) => t.completed).length} completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                {tasks.length === 0 ? (
                  <p className="text-center text-slate-500 py-8">
                    No tasks yet. Add one above to get started!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {tasks.map((task) => {
                      const config = priorityConfig[task.priority];
                      const Icon = config.icon;

                      return (
                        <div
                          key={task.id}
                          className={`flex items-center gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-l-4 ${config.borderColor}`}
                        >
                          <Checkbox
                            id={task.id}
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                          />
                          <div className="flex-1">
                            <label
                              htmlFor={task.id}
                              className={`text-base cursor-pointer block ${
                                task.completed
                                  ? "line-through text-slate-400 dark:text-slate-600"
                                  : "text-slate-900 dark:text-slate-100"
                              }`}
                            >
                              {task.title}
                            </label>
                            {task.scheduledDate && task.scheduledTime && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                📅 {new Date(task.scheduledDate).toLocaleDateString()} at {task.scheduledTime}
                                {task.duration && ` • ${task.duration} min`}
                              </p>
                            )}
                          </div>
                          <Select
                            value={task.priority}
                            onValueChange={(value) => updateTaskPriority(task.id, value as Priority)}
                          >
                            <SelectTrigger className="w-[130px]">
                              <Badge variant="outline" className={config.color}>
                                <Icon className="h-3 w-3 mr-1" />
                                {config.label}
                              </Badge>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">
                                <div className="flex items-center gap-2">
                                  <Minus className="h-4 w-4 text-blue-600" />
                                  Low
                                </div>
                              </SelectItem>
                              <SelectItem value="medium">
                                <div className="flex items-center gap-2">
                                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                                  Medium
                                </div>
                              </SelectItem>
                              <SelectItem value="high">
                                <div className="flex items-center gap-2">
                                  <ArrowUp className="h-4 w-4 text-red-600" />
                                  High
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calendar">
            <WeeklyCalendar tasks={tasks} onUpdateTask={updateTask} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

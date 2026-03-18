import React from 'react';
import { Calendar, Heart, Droplet, Moon, Sun } from 'lucide-react';

const DashboardPreview = () => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  // Generate calendar days for current month
  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };
  
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  
  // Period days (example: days 5-9)
  const periodDays = [5, 6, 7, 8, 9];
  // Predicted period (example: days 19-23)
  const predictedPeriodDays = [19, 20, 21, 22, 23];
  // Ovulation window (example: days 14-16)
  const ovulationDays = [14, 15, 16];
  
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const calendarDays = [];
  
  // Add empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="aspect-square"></div>);
  }
  
  // Add actual days
  for (let day = 1; day <= daysInMonth; day++) {
    let dayClass = "aspect-square flex items-center justify-center text-sm rounded-lg transition-all duration-200";
    
    if (periodDays.includes(day)) {
      dayClass += " bg-primary/30 text-primary font-semibold border-2 border-primary";
    } else if (predictedPeriodDays.includes(day)) {
      dayClass += " bg-primary/10 text-primary border border-primary/30 border-dashed";
    } else if (ovulationDays.includes(day)) {
      dayClass += " bg-accent/20 text-secondary border border-accent";
    } else {
      dayClass += " text-foreground/70 hover:bg-muted/50";
    }
    
    calendarDays.push(
      <div key={day} className={dayClass}>
        {day}
      </div>
    );
  }
  
  return (
    <div className="bg-card rounded-2xl shadow-xl p-6 border border-border/50 max-w-md w-full">
      {/* Calendar Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-1">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        <p className="text-sm text-muted-foreground">Your cycle at a glance</p>
      </div>
      
      {/* Calendar Grid */}
      <div className="mb-6">
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
            <div key={i} className="text-center text-xs font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {calendarDays}
        </div>
      </div>
      
      {/* Legend */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 rounded bg-primary/30 border-2 border-primary"></div>
          <span className="text-foreground/80">Current period</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 rounded bg-primary/10 border border-primary/30 border-dashed"></div>
          <span className="text-foreground/80">Predicted period</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 rounded bg-accent/20 border border-accent"></div>
          <span className="text-foreground/80">Ovulation window</span>
        </div>
      </div>
      
      {/* Cycle Info */}
      <div className="space-y-3 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Cycle length</span>
          <span className="text-sm font-semibold text-foreground">28 days</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Next period</span>
          <span className="text-sm font-semibold text-primary">In 10 days</span>
        </div>
      </div>
      
      {/* Symptom Logging Icons */}
      <div className="mt-6 pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground mb-3">Log symptoms</p>
        <div className="flex gap-3">
          <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <Droplet className="w-5 h-5 text-primary" />
            <span className="text-xs text-foreground/70">Flow</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <Heart className="w-5 h-5 text-accent" />
            <span className="text-xs text-foreground/70">Mood</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <Moon className="w-5 h-5 text-secondary" />
            <span className="text-xs text-foreground/70">Sleep</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <Sun className="w-5 h-5 text-accent" />
            <span className="text-xs text-foreground/70">Energy</span>
          </button>
        </div>
      </div>
      
      {/* Hormonal Phase Timeline */}
      <div className="mt-6 pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground mb-3">Current phase</p>
        <div className="relative">
          <div className="flex justify-between mb-2">
            <span className="text-xs font-medium text-primary">Follicular</span>
            <span className="text-xs text-muted-foreground">Ovulation</span>
            <span className="text-xs text-muted-foreground">Luteal</span>
            <span className="text-xs text-muted-foreground">Menstrual</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full w-1/4 bg-primary rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;
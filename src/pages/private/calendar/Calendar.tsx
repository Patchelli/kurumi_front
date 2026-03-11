import { CalendarView } from "./Calendar.view";
import { useCalendarController } from "./Calendar.controller";

export const Calendar = () => {
  const controller = useCalendarController();
  return <CalendarView {...controller} />;
};

export default Calendar;

import CalendarCard from "./CalendarCard";
import CalendarGrid from "./CalendarGrid";
import CalendarHeader from "./CalendarHeader";
import WeekDaysRow from "./WeekDaysRow";

import { CALENDAR_CELLS,CALENDAR_TITLE, WEEK_DAYS } from "./CalendarData";

function CalendarPage(){
    return(
        <div>
        <CalendarHeader title={CALENDAR_TITLE}/>
        <CalendarCard title="Calendario">
            <WeekDaysRow weekdays={WEEK_DAYS}/>
            <CalendarGrid cells={CALENDAR_CELLS}/>

        </CalendarCard>
        <CalendarCard title="Objetivo de aula">
            <p>
                nesta etapa, praticamos a compenetização, props 
            </p>
        </CalendarCard>
</div>
    )
}
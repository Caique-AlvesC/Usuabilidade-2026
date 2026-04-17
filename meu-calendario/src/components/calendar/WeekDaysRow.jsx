function WeekDaysRow({weekdays}){
return(
    <ul>
        {WeekDaysRow.map((day)=>(
        <li Key={day}>{day}</li>
    
    
    ))}
    </ul>
)

}

export default WeekDaysRow
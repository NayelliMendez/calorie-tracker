import { useMemo } from "react"

import { Activity } from "../types"
import CalorieDisplay from "./CalorieDisplay"

type CalorieTrackerProps = {
    Activities: Activity[]
}

const CalorieTracker = ({ Activities }: CalorieTrackerProps) => {

    const CaloriesConsumed = useMemo(() => Activities.reduce((total, activi) =>
        activi.category === 1 ? total + activi.calories : total, 0),
        [Activities])

    const CaloriesBurned = useMemo(() => Activities.reduce((total, activi) =>
        activi.category === 2 ? total + activi.calories : total, 0),
        [Activities])

    const CaloriesTotal = useMemo(() => CaloriesConsumed - CaloriesBurned, [CaloriesConsumed, CaloriesBurned])


    return (
        <>
            <div className="bg-black" >
                <h1 className=" text-3xl text-white  text-center  font-bold" >Resumen de Calorias</h1>
                <div className="flex flex-col items-center md:flex-row md:justify-around gap-5 ">
                    <CalorieDisplay 
                    calories = {CaloriesConsumed}
                    text={'Consumidas'}
                    />
                    <CalorieDisplay 

                   calories={CaloriesBurned} 
                       text={"Quemadas" }
                        />
                  <CalorieDisplay 
                  calories={CaloriesTotal}
                  text={'Diferencia'}
                  />
                    
                </div>


            </div>


        </>
    )
}

export default CalorieTracker

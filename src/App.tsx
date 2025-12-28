import { useEffect, useMemo, useReducer } from "react"
import Form from "./components/Form"
import { activityReducer, initialState } from "./reducers/activity-reducer"
import ActivityList from "./components/ActivityList"
import CalorieTracker from "./components/CalorieTracker"

function App() {
  const [state, dispatch] = useReducer(activityReducer, initialState)

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(state?.activities))


  }, [state?.activities])

  const disabled = useMemo(() => state?.activities.length , [state?.activities])
  
  return (
    <>
      <header className="bg-lime-600 py-3">
        <div className="max-w-4xl mx-auto flex justify-between">
          <h1 className="text-center text-lg font-bold text-white uppercase">
            Contador de Calorias
          </h1>
          <button
           className="p-2 uppercase bg-gray-700 text-white text-xs hover:bg-gray-900 rounded-lg disabled:opacity-10 cursor-pointer"
           disabled={!disabled}
           onClick={() => dispatch({type : 'restart-app'})}
           >
            Reiniciar app
          </button>
        </div>

      </header>

      <section className="bg-lime-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form dispatch={dispatch} state={state} />
        </div>

      </section>

<section>
  <CalorieTracker Activities= {state.activities}/>
</section>


      <section className="p-10 mx-auto max-w-4xl">
        <ActivityList
          activities={state?.activities} dispatch={dispatch}
        />
      </section>


    </>
  )
}

export default App

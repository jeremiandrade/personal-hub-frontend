import { useState } from "react"
import CalendarBar from "./components/CalendarBar"

function App() {


  const [giornoSelezionato, setGiornoSelezionanto] = (oggi.getDate())





  return (
    <>
      <header>
        <h1>Personal Hub</h1>
        <div>
          <button><i class="bi bi-calendar3"></i></button>
          <button><i class="bi bi-wechat"></i></button>
          <button><i class="bi bi-people"></i></button>
          <button><i className="bi bi-bar-chart"></i></button>
          <button> <i class="bi bi-bell"></i></button>
          <button> Add new appointment </button>

        </div>

        <h3>My <br />
          Calendar
        </h3>
        <CalendarBar

        />
      </header>

      <main>
        <div>

          <h2>Schedule Overview</h2>
          <p>List</p>
          <p>Board</p>
        </div>


      </main>



    </>
  )
}

export default App

import './App.css'
import {router} from "./routes.tsx"
import { RouterProvider } from '@tanstack/react-router'
import { ThemeProvider } from './Context/ThemeContext.tsx'
import {Toaster} from "react-hot-toast"

function App() {

  return (
    <>
      <ThemeProvider>
        <RouterProvider router={router}/>
        <Toaster
          position="top-center"
          reverseOrder={false}
        />
      </ThemeProvider>
    </>
  )
}

export default App

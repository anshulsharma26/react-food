import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Body  from './components/Body'
import About from './components/About'
import Error from './components/Error'
import Resturant from './components/Resturant'

import {createBrowserRouter,RouterProvider} from "react-router-dom"

const appRouter = createBrowserRouter([
  {
    "path": "/",
    "element": <Body />,
    "errorElement": <Error />
  },
  {
    "path": "/about",
    "element": <About />
  },
  {
    "path": "/resturant/:id",
    "element": <Resturant />
  }

])

function App() {

  return (
    <>
      <Header />
      <RouterProvider router={appRouter} />
      <Footer />
    </>
  )
}


export default App

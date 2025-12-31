import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './common/header'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layout/mainLayout'
import HomePage from './pages/homePage'
import AddItemForm from './components/addItem'
import Purchased from './pages/purchesed'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path='/' element={<HomePage />} />
            <Route path='/add-item' element={<AddItemForm />} />
            <Route path='/purchased' element={<Purchased/>} />
        </Route>
      </Routes>

    </>
  )
}

export default App

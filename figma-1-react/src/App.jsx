import { useState } from 'react'
import './App.css'
import './styles/normalize.css'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Extension from './components/Extension/Extension'
import CTA from './components/CTA/CTA'
import Feature from './components/Feature/Features'
import FAQ from './components/FAQ/FAQ'
import Footer from './components/Footer/Footer'

function App() {

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Feature/>
        <Extension/>
        <FAQ/>
        <CTA/>
      </main>
      <Footer/>
    </>
  )
}

export default App
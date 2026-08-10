import React from 'react'
import FetchMultiPosts from './components/FetchMultiPosts'
import FetchSinglePosts from './components/FetchSinglePosts'
import UseReducer from './components/UseReducer'

const App = () => {
  return (
    <div>
      <FetchMultiPosts/>
      <FetchSinglePosts/>
      <UseReducer/>
    </div>
  )
}

export default App

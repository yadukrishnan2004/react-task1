import React from 'react'

const App = () => {
  const [theme, setTheme] = React.useState('light')
  const toggleTheme = () => {
    theme === 'light' ? setTheme('dark') : setTheme('light');
  }
  return (
    <div class={`container ${theme}`}>
    <div className={`app ${theme}`} onClick={toggleTheme}>Theme
    </div>
      
    </div>
  )
}

export default App

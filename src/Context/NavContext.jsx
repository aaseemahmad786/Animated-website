 import { createContext, useState } from 'react'

export const NavbarContext = createContext(null)

const NavContext = ({ children }) => {
  const [navOpen, setNavopen] = useState(false)

  return (
    <NavbarContext.Provider value={{navOpen, setNavopen}}>
      {children}
    </NavbarContext.Provider>
  )
}

export default NavContext

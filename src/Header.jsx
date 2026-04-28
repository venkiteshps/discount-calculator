import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (
    <div>
      <Navbar className="bg-black">
        
        <div className='text-center w-100 p-2'>
              <Navbar.Brand href="#home" className='text-light text-center fs-1 fw-bold '>
                <img
                  alt=""
                  src="/src/assets/—Pngtree—yellow discount 50 off vector_21005101 (1).png"
                  width="60"
                  height="60"
                  className="d-inline-block align-top"
                />{' '}
                Discount Calculator
              </Navbar.Brand>
            
        </div>
      </Navbar>
    </div>
  )
}

export default Header

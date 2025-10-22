import React from 'react'
import {Navbar  } from 'react-bootstrap';

function Header() {
  return (
    <>
         <Navbar className="bg-info">
     
          <Navbar.Brand className='text-danger fw-bolder w-100%'>
            <img
              alt=""
              src="https://cdn.pixabay.com/animation/2023/01/09/18/04/18-04-38-312_512.gif"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            Counter App
          </Navbar.Brand>
     
      </Navbar>

    </>
  )
}

export default Header
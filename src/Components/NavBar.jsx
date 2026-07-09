import React from 'react'

const NavBar = () => {
  return (
    <div>

    <nav className="navbar navbar-expand-lg bg-primary navbar-dark">
        
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Library</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="/">Add Book</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/Search">search</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/Delete">Delete</a>
        </li>
         <li class="nav-item">
          <a class="nav-link" href="/ViewBook">ViewBooks</a>
        </li>
        
      </ul>
    </div>
  </div>
</nav>

    </div>
  )
}

export default NavBar
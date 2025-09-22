import react from 'react';

function Menu() {
    return (
      <nav className="navbar bg-body-tertiary">
          <div className="container-fluid">
            <div className= "row">
              <div className= "col-md-6">
                <a className="navbar-brand" href="/" role="button">Home</a>
                <a className="navbar-brand" href="/about" role="button">About</a>
                <a className="navbar-brand" href="/contact" role="button">Contact</a>
                <a className="navbar-brand" href="/services" role="button">Services</a>
              </div>
            </div>
           
          </div>
        </nav>
  );
  }
   
  export default Menu;
   
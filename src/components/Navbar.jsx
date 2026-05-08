import React from 'react'
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
    const { cartCount } = useCart() || { cartCount: 0 };

    return (
        <section className="row">
            <div className="col-md-12">
                {/* a nav with the navbar content  */}
                <nav className="navbar  navbar-expand-md  bg-light">
                    <a href="/" className="navbar-brand  text-success ">Skin care products</a>
                    <button className="navbar-toggler" data-bs-target="#navbarcollapse" data-bs-toggle="collapse">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* a division containing the links  */}
                    <div className="collapse navbar-collapse" id="navbarcollapse">
                        <div className="navbar-nav">
                            <a href="/" className="nav-link">Home</a>
                            <a href="/addproduct" className="nav-link">Add product</a>
                            <a href="/signup" className="nav-link">Signup</a>
                            <a href="/signin" className="nav-link">Signin</a>
                            <a href="/cart" className="nav-link">Cart ({cartCount})</a>
                        </div>
                    </div>
                </nav>
            </div>
        </section>
    )
}

export default Navbar
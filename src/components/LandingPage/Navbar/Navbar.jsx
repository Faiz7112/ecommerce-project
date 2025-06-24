import './Navbar.css'

function Navbar() {
    return (

        <body>
            <header>
                <nav>
                    <div class="nav-left">
                        <link rel="stylesheet" href="style.css" />
                        <link
                            href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
                            rel="stylesheet" />
                        <title>Myntra Clone</title>
                        <img src="https://cdn.iconscout.com/icon/free/png-256/free-myntra-logo-icon-download-in-svg-png-gif-file-formats--shopping-brand-online-application-app-mobile-indian-companies-pack-logos-icons-2249158.png?f=webp&w=256"
                            alt="" />
                        <ul class="nav-menu">
                            <a href='#' class="men"> MEN</a>
                            <a href='#' class="women"> WOMEN</a>
                            <a href='#' class="kids"> KIDS</a>
                            <a href='#' class="home"> HOME</a>
                            <a href='#' class="beauty"> BEAUTY</a>
                            <a href='#' class="genz"> GENZ</a>
                            <a href='#' class="studio"> <li class="generative"> STUDIO <span>NEW</span></li></a>
                        </ul>
                        <i class="fa-solid fa-bars"></i>
                    </div>
                    <div class="nav-right">
                        <div class="search-bar">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" placeholder="Search for products, brands and more" />
                        </div>
                            <div class = "profile">
                                <i class="fa-regular fa-user"></i>
                                <p>Profile</p>
                            </div>
                            <div class = "wishlist">
                                <i class="fa-regular fa-heart"></i>
                                <p>Wishlist</p>
                            </div>
                            <div class = "bag">
                                <i class="fa-solid fa-bag-shopping"></i>
                                <p>Bag</p>
                            </div>
                    </div>
                </nav>
            </header>
        </body>
    );
}

export default Navbar
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import clsx from "clsx";

const NavMenu = ({ menuWhiteClass, sidebarMenu }) => {
  return (
    <div
      className={clsx(
        sidebarMenu
          ? "sidebar-menu"
          : `main-menu ${menuWhiteClass ? menuWhiteClass : ""}`
      )}
    >
      <nav>
        <ul>
          <li>
            <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
          </li>

          <li>
            <Link to={process.env.PUBLIC_URL + "/about-us"}>About</Link>
          </li>

          <li>
            <Link to={process.env.PUBLIC_URL + "/products"}>
              Products
              {sidebarMenu ? (
                <span>
                  <i className="fa fa-angle-right"></i>
                </span>
              ) : (
                <i className="fa fa-angle-down" />
              )}
            </Link>
            <ul className="mega-menu">
              <li>
                <ul>
                  <li className="mega-menu-title">
                    <Link to={process.env.PUBLIC_URL + "/1mm/"}>
                      Acrylic Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Stone"}>
                      Stone Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Sparkle"}>
                      Sparkle Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Solid"}>
                      Solid Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Shimmer"}>
                      Shimmer  Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Reflect"}>
                      Reflect  Laminates
                    </Link>
                  </li>

                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Natural Wood"}>
                      Natural Wood  Laminates
                    </Link>
                  </li>

                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Metallo"}>
                       Metallo  Laminates
                    </Link>
                  </li>

                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/Acrylish/?tag=Marblex"}>
                       Marblex  Laminates
                    </Link>
                  </li>
                  
                </ul>
              </li>

              <li>
                <ul>
                  <li className="mega-menu-title">
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>
                      1mm + Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=Stone"}>
                      Stone Laminates
                    </Link>
                  </li>

                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=Sparkle"}>
                      Sparkle Laminates
                    </Link>
                  </li>


                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=Metallics"}>
                      Metallic Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=Foil"}>
                      Foil Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=Solid"}>
                      Solid Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=Solid Textured"}>
                      Solid Textured Laminates
                    </Link>
                  </li>

                   <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=Woodgrain"}>
                      Woodgrain  Laminates
                    </Link>
                  </li>


                   <li>
                    <Link to={process.env.PUBLIC_URL + "/products/1mm/?tag=woodgrain-textured"}>
                      Woodgrain Textured 
                    </Link>
                  </li>





                </ul>
              </li>

              <li>
                <ul>
                  <li className="mega-menu-title">
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>
                      0.8 MM Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/0.8mm/?tag=Stone"}>
                      Stone Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/0.8mm/?tag=Solid Textured"}>
                      Solid Textured
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/0.8mm/?tag=Solid Suede"}>
                      Solid Suede
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/0.8mm/?tag=Woodgrain Textured"}>
                      Woodgrain Textured
                    </Link>
                  </li>

                   <li>
                    <Link to={process.env.PUBLIC_URL + "/products/0.8mm/?tag=Woodgrain Suede"}>
                      Woodgrain Suede
                    </Link>
                  </li>

                   <li>
                    <Link to={process.env.PUBLIC_URL + "/products/0.8mm/?tag=Metallic"}>
                      Metallic
                    </Link>
                  </li>


                </ul>
              </li>

              

              

              <li>
                <ul>
                  <li className="mega-menu-title">
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>
                      PVC Range Laminate
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=abstract textures"}>
                      Abstract Textured
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=Classic Leather"}>
                      Classic Leather
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=Fabric"}>
                      Fabric
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=Flower"}>
                      Flower
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=Fort Stone"}>
                      Fort Stone
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=high gloss wooden"}>
                      High-gloss Wooden
                    </Link>
                  </li>


                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=Liane Style"}>
                      Liane Style
                    </Link>
                  </li>


                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=metallic textures"}>
                      Metalic Textured
                    </Link>
                  </li>


                  <li>
                    <Link to={process.env.PUBLIC_URL + "/products/pvc/?tag=Metallics"}>
                      Metallics
                    </Link>
                  </li>

                </ul>
              </li>



              <li>
                <ul>
                  <li className="mega-menu-title">
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>
                      Liner Laminates
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>Fabric</Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>Solid</Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>
                      Woodgrain
                    </Link>
                  </li>
                </ul>
              </li>

              <li>
                <ul>
                  <li className="mega-menu-title">
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>
                      Sofitto Panels
                    </Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>Groovex</Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>Verto</Link>
                  </li>
                  <li>
                    <Link to={process.env.PUBLIC_URL + "/product/1"}>SoftLine</Link>
                  </li>
                </ul>
              </li>
            </ul>
          </li>

          <li>
            <Link to={process.env.PUBLIC_URL + "/event"}>
              Exhibition & Media
            </Link>
          </li>

          <li>
            <Link to={process.env.PUBLIC_URL + "/blog"}>Blog</Link>
          </li>

          <li>
            <Link to={process.env.PUBLIC_URL + "/career"}>Career</Link>
          </li>

          <li>
            <Link to={process.env.PUBLIC_URL + "/"}>Experience Center</Link>
          </li>

          <li>
            <Link to={process.env.PUBLIC_URL + "/contact"}>Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

NavMenu.propTypes = {
  menuWhiteClass: PropTypes.string,
  sidebarMenu: PropTypes.bool,
};

export default NavMenu;

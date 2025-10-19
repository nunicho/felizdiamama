
import Header from "../../2-Sections/Header/Header"
import About from "../../2-Sections/About/About"
import ProfileAndSkills from "../../2-Sections/Profile&Skills/Profile&Skills"
import Portfolio from "../../2-Sections/Portfolio/Portfolio"
import Styleshout from "../../2-Sections/Styleshout/Styleshout"
import MyServices from "../../2-Sections/MyServices/MyServices"
import Stats from "../../2-Sections/Stats/Stats"
import Testimonials from "../../2-Sections/Testimonials/Testimonials"


const Landing = () => {
  return (
    <div>
        <Header />
        <About />
        <ProfileAndSkills />
        <Portfolio />
        <Styleshout />
        <MyServices />
        <Stats />
        <Testimonials />
    </div>
  )
}
export default Landing
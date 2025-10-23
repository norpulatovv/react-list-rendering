import './App.css'
import Card from "./components/Card.jsx"
import logo1 from "./assets/image 8.png"
import logo2 from "./assets/image.png"
import logo3 from "./assets/img.png"
import logo4 from "./assets/img1.png"
import logo5 from "./assets/img2.png"
import logo6 from "./assets/img3.png"
import logo7 from "./assets/img4.png"
import logo8 from "./assets/img5.png"
import logo9 from "./assets/img6.png"
import logo10 from "./assets/img7.png"


function App() {

  return (
    <div>
      <div className='mx-auto max-w-[1400px]'>
        <h1 className='text-[#000000] text-[48px] font-bold pt-[10px]'>Users</h1>
        <div className='mt-[60px] flex items-center justify-between flex-wrap gap-[80px] mb-[100px]'>
          <Card job={"Frontend Developer"} title={"Farrux Mengboyev"} img={logo1}/>
          <Card job={"Web Design"} title={"Nizommiddin Rahimberdiyev"} img={logo6} />
          <Card job={"Web Developer"} title={"Ilyosbek"} img={logo2}/>
          <Card job={"Bloger"} title={"Temur Alixanov "} img={logo8} />
          <Card job={"PUBG"} title={"Aslamboy "} img={logo9} />
          <Card job={"YouTuber"} title={"Isomtv "} img={logo10} />
          <Card job={"Backend Developer"} title={"Murodbek Fayzikhanov"} img={logo7} /> 
          <Card job={"Frontend Developer"} title={"Mirfazil Mirsharipov"} img={logo3} />
          <Card job={"Bloger"} title={"dili.me"} img={logo4} />
          <Card job={"Bloger"} title={"Omonxon"} img={logo5} />
        </div>
      </div>


    </div>
  )
}

export default App

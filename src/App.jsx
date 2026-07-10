import React, { useState, useEffect } from "react";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaBars,
  FaTimes,
  FaSearch,
  FaUserGraduate,
  FaChevronDown
} from "react-icons/fa";

import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./index.css";
const menuItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Academics", id: "academics" },
  { label: "Admissions", id: "admissions" },
  { label: "Departments", id: "departments" },
  { label: "Placements", id: "placements" },
  { label: "Research", id: "research" },
  { label: "Campus", id: "campus" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" }
];
function AnimatedCounter({ end, duration = 3 }) {

  const [value, setValue] = useState(0);

  useEffect(() => {

    let startTime = null;
    let frameId;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setValue(Math.floor(progress * end));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);

  }, [end, duration]);

  return <>{value.toLocaleString()}</>;

}

function CountdownTimer({ targetDate }) {

  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference <= 0) {
      return { Days: 0, Hours: 0, Minutes: 0, Seconds: 0 };
    }
    return {
      Days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      Hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      Minutes: Math.floor((difference / 1000 / 60) % 60),
      Seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-4 md:gap-8">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div
          key={label}
          className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl md:rounded-3xl py-6 md:py-10 text-center"
        >
          <div className="text-3xl md:text-6xl font-black text-yellow-400 tabular-nums">
            {String(value).padStart(2, "0")}
          </div>
          <div className="text-xs md:text-base uppercase tracking-widest text-gray-300 mt-2">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {

const [mobileMenu,setMobileMenu]=useState(false);

const [navbar,setNavbar]=useState(false);

const [showEnquiry,setShowEnquiry]=useState(false);

const [formSubmitted,setFormSubmitted]=useState(false);

const [applicantId,setApplicantId]=useState("");

const [formData,setFormData]=useState({name:"",phone:"",email:"",course:""});

const [logoErrors,setLogoErrors]=useState({});

const headerRef = React.useRef(null);

const [headerHeight,setHeaderHeight]=useState(120);

useEffect(()=>{

const measure=()=>{
  if(headerRef.current){
    setHeaderHeight(headerRef.current.offsetHeight);
  }
};

measure();

window.addEventListener("resize",measure);

const timeout1 = setTimeout(measure, 300);
const timeout2 = setTimeout(measure, 1000);

return ()=>{
  window.removeEventListener("resize",measure);
  clearTimeout(timeout1);
  clearTimeout(timeout2);
};

},[navbar]);

useEffect(()=>{

const changeBackground=()=>{

if(window.scrollY>=50){

setNavbar(true);

}else{

setNavbar(false);

}

};

window.addEventListener("scroll",changeBackground);

return ()=>window.removeEventListener("scroll",changeBackground);

},[]);

const scrollToSection = (id) => {

setMobileMenu(false);

const el = document.getElementById(id);

if(el){
  const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;
  window.scrollTo({ top, behavior: "smooth" });
}

};

const openEnquiry = () => {

setMobileMenu(false);

setFormSubmitted(false);

setShowEnquiry(true);

};

const handleFormChange = (field, value) => {

setFormData((prev)=>({...prev,[field]:value}));

};

const handleFormSubmit = () => {

const id = "INST-" + Math.floor(10000 + Math.random()*89999);

setApplicantId(id);

setFormSubmitted(true);

};

return(

<div className="bg-white overflow-x-hidden">

{/* FIXED HEADER WRAPPER — top bar + nav travel together so nothing overlaps */}

<header ref={headerRef} className="fixed top-0 left-0 w-full z-50">

{/* TOP HEADER */}

<div className={`bg-slate-950 text-white text-sm overflow-hidden transition-all duration-500 ${navbar ? "max-h-0 opacity-0" : "max-h-20 opacity-100"}`}>

<div className="max-w-7xl mx-auto px-6 py-2 flex justify-between">

<div className="flex gap-6">

<div className="flex items-center gap-2">

<FaPhoneAlt/>

+91 9876543210

</div>

<div className="flex items-center gap-2">

<FaEnvelope/>

info@institute.edu

</div>

</div>

<div className="flex gap-4 text-lg">

<FaFacebookF className="hover:text-yellow-400 cursor-pointer"/>

<FaInstagram className="hover:text-yellow-400 cursor-pointer"/>

<FaLinkedinIn className="hover:text-yellow-400 cursor-pointer"/>

<FaYoutube className="hover:text-yellow-400 cursor-pointer"/>

</div>

</div>

</div>

<nav

className={`

w-full

transition-all

duration-500

${
navbar
?

"bg-white shadow-2xl"

:

"bg-white/70 backdrop-blur-lg"

}

`}

>

<div className="max-w-7xl mx-auto">

<div className="flex justify-between items-center px-6 py-4">

<div>

<h1 className="text-3xl font-black text-blue-900">

INSTITUTE

</h1>

<p className="text-sm text-gray-500">

Inspire • Learn • Grow

</p>

</div>

<ul className="hidden lg:flex gap-8 font-semibold">

{

menuItems.map((item,index)=>(

<li

key={index}

onClick={()=>scrollToSection(item.id)}

className="cursor-pointer hover:text-blue-700 duration-300"

>

{item.label}

</li>

))

}

</ul>

<div className="hidden lg:flex items-center gap-5">

<FaSearch className="text-xl cursor-pointer"/>

<button onClick={openEnquiry} className="bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-900 hover:scale-105 duration-300">

Admission Open

</button>

</div>

<div

className="lg:hidden text-3xl"

onClick={()=>setMobileMenu(!mobileMenu)}

>

{

mobileMenu

?

<FaTimes/>

:

<FaBars/>

}

</div>

</div>

{mobileMenu && (

<div className="lg:hidden bg-white border-t border-gray-200 shadow-2xl px-6 py-4">

<ul className="flex flex-col gap-4 font-semibold">

{menuItems.map((item, index) => (

<li
key={index}
onClick={() => scrollToSection(item.id)}
className="cursor-pointer hover:text-blue-700 duration-300"
>
{item.label}
</li>

))}

</ul>

<button onClick={openEnquiry} className="w-full mt-6 bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-900 duration-300">
Admission Open
</button>

</div>

)}

</div>

</nav>

</header>

{/* Spacer so fixed header never overlaps the content below it — height is measured live from the real header, not guessed */}
<div style={{ height: headerHeight, transition: "height 0.3s ease" }}></div>

{/* ================= HERO SECTION ================= */}

<section id="home" className="relative flex items-center justify-center overflow-hidden" style={{ minHeight: `calc(100vh - ${headerHeight}px)` }}>

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=80"
    alt="Campus"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-blue-900/50"></div>

  {/* Floating Blur Circle */}
  <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl top-20 left-10 animate-pulse"></div>

  <div className="absolute w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

  {/* Content */}

  <div className="relative z-10 max-w-7xl mx-auto px-6">

    <motion.div

      initial={{opacity:0,y:60}}

      animate={{opacity:1,y:0}}

      transition={{duration:1}}

      className="max-w-3xl"

    >

      <span className="bg-yellow-400 text-slate-900 px-5 py-2 rounded-full font-bold">

        Admissions Open 2026

      </span>

      <h1 className="text-6xl md:text-7xl font-black text-white mt-8 leading-tight">

        Building

        <span className="text-yellow-400">

          {" "}Future Leaders{" "}

        </span>

        Through

        <span className="text-blue-400">

          {" "}Quality Education

        </span>

      </h1>

      <p className="text-gray-200 mt-8 text-xl leading-9">

        Excellence in Education • Innovation • Research • Placements

      </p>

      <div className="flex gap-5 mt-10">

        <button onClick={openEnquiry} className="bg-yellow-400 text-slate-900 px-8 py-4 rounded-full font-bold hover:scale-105 duration-300">

          Apply Now

        </button>

        <button onClick={()=>scrollToSection("campus")} className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-slate-900 duration-300">

          Explore Campus

        </button>

      </div>

    </motion.div>

  </div>

</section>
{/* ================= HERO STATISTICS ================= */}

<section className="relative -mt-24 z-20">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-gray-200"
      >
        <div className="text-5xl mb-4">🎓</div>

        <h2 className="text-4xl font-black text-blue-900">
          <AnimatedCounter end={25000} duration={3} />+
        </h2>

        <p className="text-gray-600 mt-3 font-semibold">
          Students
        </p>
      </motion.div>

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-gray-200"
      >
        <div className="text-5xl mb-4">👨‍🏫</div>

        <h2 className="text-4xl font-black text-blue-900">
          <AnimatedCounter end={850} duration={3} />+
        </h2>

        <p className="text-gray-600 mt-3 font-semibold">
          Faculty Members
        </p>
      </motion.div>

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-gray-200"
      >
        <div className="text-5xl mb-4">🏆</div>

        <h2 className="text-4xl font-black text-blue-900">
          <AnimatedCounter end={98} duration={3} />%
        </h2>

        <p className="text-gray-600 mt-3 font-semibold">
          Placement Rate
        </p>
      </motion.div>

      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center border border-gray-200"
      >
        <div className="text-5xl mb-4">🌍</div>

        <h2 className="text-4xl font-black text-blue-900">
          <AnimatedCounter end={75} duration={3} />+
        </h2>

        <p className="text-gray-600 mt-3 font-semibold">
          International Partners
        </p>
      </motion.div>

    </div>

  </div>

</section>

{/* ================= ADMISSION COUNTDOWN (unique feature) ================= */}

<section id="admissions" className="py-24 bg-slate-900 text-white relative overflow-hidden">

  <div className="absolute w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl -top-20 -left-20"></div>
  <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-20 -right-20"></div>

  <div className="max-w-5xl mx-auto px-6 text-center relative z-10">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <span className="uppercase tracking-[5px] text-yellow-400 font-bold">
        Don't Miss Out
      </span>

      <h2 className="text-4xl md:text-5xl font-black mt-5">
        Admissions 2026 Close In
      </h2>

      <p className="text-gray-300 mt-5 text-lg max-w-2xl mx-auto">
        Seats are limited. Secure your place before the countdown ends.
      </p>

      <div className="mt-12">
        <CountdownTimer targetDate="2026-09-01T00:00:00" />
      </div>

      <button onClick={openEnquiry} className="mt-12 bg-yellow-400 text-slate-900 px-10 py-4 rounded-full font-bold hover:scale-105 duration-300">
        Apply Before Deadline
      </button>
    </motion.div>

  </div>

</section>
{/* ================= WHY CHOOSE US ================= */}

<section className="py-28 bg-gradient-to-b from-white to-slate-100">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{opacity:0,y:40}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.8}}
      viewport={{once:true}}
      className="text-center mb-20"
    >

      <span className="text-blue-700 font-bold uppercase tracking-[4px]">
        Why Choose Us
      </span>

      <h2 className="text-5xl font-black text-slate-900 mt-4">
        Experience Excellence in Education
      </h2>

      <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
        Our institute combines academic excellence, modern infrastructure,
        experienced faculty, innovation, and industry collaborations to prepare
        students for successful careers.
      </p>

    </motion.div>

    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

      {[
        {
          icon:"🎓",
          title:"Academic Excellence",
          desc:"Outcome-based learning with highly qualified faculty and modern teaching methods."
        },
        {
          icon:"💼",
          title:"100% Placement Support",
          desc:"Training, internships, career guidance and top recruiters visiting every year."
        },
        {
          icon:"🔬",
          title:"Innovation & Research",
          desc:"Modern laboratories, funded projects and research opportunities."
        },
        {
          icon:"🌍",
          title:"Global Exposure",
          desc:"International collaborations, student exchange and global certifications."
        },
        {
          icon:"🏫",
          title:"Smart Campus",
          desc:"Digital classrooms, Wi-Fi campus, modern library and advanced labs."
        },
        {
          icon:"❤️",
          title:"Student Development",
          desc:"Sports, clubs, technical events, cultural activities and leadership programs."
        }
      ].map((item,index)=>(

        <motion.div
          key={index}
          whileHover={{
            y:-12,
            scale:1.03
          }}
          transition={{duration:0.3}}
          className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl border border-slate-100 duration-300"
        >

          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-4xl mb-6">
            {item.icon}
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            {item.title}
          </h3>

          <p className="text-gray-600 leading-8">
            {item.desc}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>
{/* ================= ABOUT INSTITUTE ================= */}

<section id="about" className="py-32 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* LEFT IMAGE */}

      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative"
      >

        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
          alt="Institute"
          className="rounded-3xl shadow-2xl w-full h-[520px] object-cover"
        />

        {/* Floating Badge */}

        <div className="absolute -bottom-10 -right-10 bg-blue-700 text-white rounded-3xl p-8 shadow-2xl">

          <h2 className="text-5xl font-black">
            25+
          </h2>

          <p className="text-lg">
            Years of Excellence
          </p>

        </div>

      </motion.div>

      {/* RIGHT CONTENT */}

      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <span className="uppercase tracking-[4px] text-blue-700 font-bold">
          About Our Institute
        </span>

        <h2 className="text-5xl font-black text-slate-900 mt-5 leading-tight">

          Inspiring Innovation,

          <br />

          Building Future Leaders

        </h2>

        <p className="text-gray-600 mt-8 leading-9 text-lg">

          Our institute is committed to providing world-class education,
          advanced research opportunities, and strong industry partnerships.
          We focus on innovation, leadership, ethics, and practical learning
          to prepare students for successful careers across the globe.

        </p>

        <div className="grid grid-cols-2 gap-6 mt-12">

          <div className="bg-blue-50 rounded-2xl p-6">

            <h3 className="text-3xl mb-3">🎯</h3>

            <h4 className="font-bold text-xl">
              Vision
            </h4>

            <p className="text-gray-600 mt-3">
              To become a globally recognized institution producing future innovators.
            </p>

          </div>

          <div className="bg-yellow-50 rounded-2xl p-6">

            <h3 className="text-3xl mb-3">🚀</h3>

            <h4 className="font-bold text-xl">
              Mission
            </h4>

            <p className="text-gray-600 mt-3">
              Deliver quality education through technology, research and industry collaboration.
            </p>

          </div>

        </div>

        <button className="mt-12 bg-blue-700 hover:bg-blue-900 text-white px-10 py-4 rounded-full font-bold duration-300">

          Read More →

        </button>

      </motion.div>

    </div>

  </div>

</section>
{/* ================= ACADEMIC PROGRAMS ================= */}

<section id="academics" className="py-32 bg-gradient-to-br from-slate-100 via-white to-blue-50">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >

      <span className="uppercase tracking-[5px] text-blue-700 font-bold">
        Academics
      </span>

      <h2 className="text-5xl font-black text-slate-900 mt-5">
        Explore Our Academic Programs
      </h2>

      <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-6 leading-8">
        We offer industry-focused programs designed to develop innovation,
        technical skills, leadership qualities, and research excellence.
      </p>

    </motion.div>

    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

      {[
        {
          icon:"💻",
          title:"Computer Science & Engineering",
          desc:"AI, Full Stack Development, Cloud Computing, Cyber Security and Software Engineering."
        },
        {
          icon:"🤖",
          title:"Artificial Intelligence",
          desc:"Machine Learning, Deep Learning, Robotics and Data Science."
        },
        {
          icon:"⚡",
          title:"Electronics & Communication",
          desc:"VLSI, Embedded Systems, IoT, Wireless Communication and Signal Processing."
        },
        {
          icon:"🏗",
          title:"Civil Engineering",
          desc:"Smart Infrastructure, Structural Engineering and Sustainable Construction."
        },
        {
          icon:"⚙",
          title:"Mechanical Engineering",
          desc:"Automation, CAD/CAM, Manufacturing and Industrial Design."
        },
        {
          icon:"📊",
          title:"MBA & Management",
          desc:"Finance, Marketing, Human Resources and Entrepreneurship."
        }
      ].map((course,index)=>(

        <motion.div
          key={index}
          whileHover={{
            y:-15,
            scale:1.03
          }}
          transition={{duration:0.4}}
          className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl duration-500 border border-slate-100"
        >

          <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-10 text-center">

            <div className="text-6xl group-hover:scale-110 duration-500">

              {course.icon}

            </div>

          </div>

          <div className="p-8">

            <h3 className="text-2xl font-bold text-slate-900 mb-5">

              {course.title}

            </h3>

            <p className="text-gray-600 leading-8">

              {course.desc}

            </p>

            <button className="mt-8 text-blue-700 font-bold hover:text-yellow-500 duration-300">

              Learn More →

            </button>

          </div>

        </motion.div>

      ))}

    </div>

  </div>

</section>
{/* ================= CAMPUS FACILITIES ================= */}

<section id="campus" className="py-32 bg-slate-900 text-white">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >

      <span className="uppercase tracking-[5px] text-yellow-400 font-bold">
        Campus Facilities
      </span>

      <h2 className="text-5xl font-black mt-5">
        Everything You Need to Succeed
      </h2>

      <p className="text-gray-300 max-w-3xl mx-auto mt-6 text-lg leading-8">
        Our campus provides modern infrastructure and world-class facilities
        that create an inspiring learning environment.
      </p>

    </motion.div>

    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

      {[
        {
          icon:"🧪",
          title:"Advanced Laboratories",
          desc:"Modern labs equipped with the latest technology."
        },
        {
          icon:"📚",
          title:"Digital Library",
          desc:"Thousands of books, journals and online resources."
        },
        {
          icon:"🏟",
          title:"Sports Complex",
          desc:"Indoor and outdoor sports with professional coaching."
        },
        {
          icon:"🏠",
          title:"Hostel",
          desc:"Comfortable accommodation with 24×7 security."
        },
        {
          icon:"🍽",
          title:"Cafeteria",
          desc:"Healthy meals and refreshments throughout the day."
        },
        {
          icon:"🚌",
          title:"Transport",
          desc:"Bus facilities connecting all major city locations."
        },
        {
          icon:"💻",
          title:"Innovation Hub",
          desc:"Incubation centre for startups and research projects."
        },
        {
          icon:"🌐",
          title:"Wi-Fi Campus",
          desc:"High-speed internet available across the campus."
        }
      ].map((facility,index)=>(

        <motion.div

          key={index}

          whileHover={{
            y:-12,
            scale:1.05
          }}

          transition={{duration:0.3}}

          className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 hover:bg-blue-700 duration-500"

        >

          <div className="text-5xl mb-6">

            {facility.icon}

          </div>

          <h3 className="text-2xl font-bold mb-4">

            {facility.title}

          </h3>

          <p className="text-gray-300 leading-8">

            {facility.desc}

          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* ================= PLACEMENT HIGHLIGHTS ================= */}

<section id="placements" className="py-32 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >

      <span className="uppercase tracking-[5px] text-blue-700 font-bold">
        Placements
      </span>

      <h2 className="text-5xl font-black text-slate-900 mt-5">
        Excellent Career Opportunities
      </h2>

      <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
        Our dedicated placement cell connects students with leading companies
        through internships, workshops and campus recruitment.
      </p>

    </motion.div>

    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

      {[
        { number:"98%", label:"Placement Rate" },
        { number:"500+", label:"Recruiting Companies" },
        { number:"₹32 LPA", label:"Highest Package" },
        { number:"1200+", label:"Offers Every Year" }
      ].map((item,index)=>(

        <motion.div

          key={index}

          whileHover={{ scale:1.05 }}

          className="bg-gradient-to-br from-blue-700 to-slate-900 text-white rounded-3xl p-10 text-center shadow-2xl"

        >

          <h2 className="text-5xl font-black">

            {item.number}

          </h2>

          <p className="mt-5 text-lg">

            {item.label}

          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>
{/* ================= TOP RECRUITERS ================= */}

<section className="py-28 bg-slate-100">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >

      <span className="uppercase tracking-[5px] text-blue-700 font-bold">
        Industry Partners
      </span>

      <h2 className="text-5xl font-black text-slate-900 mt-5">
        Trusted by Leading Recruiters
      </h2>

      <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
        Our graduates receive opportunities from leading national and international companies across multiple industries.
      </p>

    </motion.div>

    <div className="grid lg:grid-cols-6 md:grid-cols-3 grid-cols-2 gap-8">

      {[
        { name:"Google", slug:"google" },
        { name:"Microsoft", slug:"microsoft" },
        { name:"Amazon", slug:"amazon" },
        { name:"Infosys", slug:"infosys" },
        { name:"TCS", slug:"tcs" },
        { name:"IBM", slug:"ibm" },
        { name:"Accenture", slug:"accenture" },
        { name:"Capgemini", slug:"capgemini" },
        { name:"Oracle", slug:"oracle" },
        { name:"Wipro", slug:"wipro" },
        { name:"Deloitte", slug:"deloitte" },
        { name:"Adobe", slug:"adobe" }
      ].map((company, index) => (

        <motion.div
          key={index}
          whileHover={{
            scale: 1.08,
            rotate: 2
          }}
          className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center hover:shadow-2xl duration-300"
        >

          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white flex items-center justify-center text-2xl font-black relative overflow-hidden">

            {!logoErrors[company.slug] && (
              <img
                src={`https://cdn.simpleicons.org/${company.slug}/ffffff`}
                alt={company.name}
                className="w-10 h-10 object-contain"
                onError={() => setLogoErrors((prev) => ({ ...prev, [company.slug]: true }))}
              />
            )}

            {logoErrors[company.slug] && company.name.charAt(0)}

          </div>

          <h3 className="mt-5 font-bold text-slate-800 text-center">

            {company.name}

          </h3>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* ================= STUDENT TESTIMONIALS ================= */}

<section className="py-32 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >

      <span className="uppercase tracking-[5px] text-yellow-500 font-bold">
        Testimonials
      </span>

      <h2 className="text-5xl font-black text-slate-900 mt-5">
        What Our Students Say
      </h2>

    </motion.div>

    <div className="grid lg:grid-cols-3 gap-8">

      {[
        {
          name:"Sarah Ahmed",
          course:"Computer Science",
          review:"The faculty, labs and placement support helped me secure my dream software engineering role."
        },
        {
          name:"Rahul Sharma",
          course:"Mechanical Engineering",
          review:"Excellent campus environment with practical learning and amazing faculty guidance."
        },
        {
          name:"Fatima Khan",
          course:"Artificial Intelligence",
          review:"Research opportunities and industry projects prepared me for a successful career."
        }
      ].map((student,index)=>(

        <motion.div

          key={index}

          whileHover={{
            y:-12
          }}

          className="bg-slate-50 rounded-3xl p-10 shadow-xl hover:shadow-2xl duration-300"

        >

          <div className="text-yellow-500 text-3xl mb-5">

            ⭐⭐⭐⭐⭐

          </div>

          <p className="text-gray-600 leading-8 italic">

            "{student.review}"

          </p>

          <div className="mt-8">

            <h3 className="font-bold text-xl">

              {student.name}

            </h3>

            <p className="text-blue-700">

              {student.course}

            </p>

          </div>

        </motion.div>

      ))}

    </div>

  </div>

</section>
{/* ================= CAMPUS GALLERY ================= */}

<section id="gallery" className="py-32 bg-gradient-to-b from-slate-100 to-white">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >

      <span className="uppercase tracking-[5px] text-blue-700 font-bold">
        Campus Gallery
      </span>

      <h2 className="text-5xl font-black text-slate-900 mt-5">
        Experience Our Beautiful Campus
      </h2>

      <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
        Explore our classrooms, laboratories, library, sports complex and vibrant student life.
      </p>

    </motion.div>

    <div className="grid lg:grid-cols-3 gap-8">

      {[
        {
          image:"https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1000&q=80",
          title:"Modern Campus"
        },
        {
          image:"https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1000&q=80",
          title:"Digital Library"
        },
        {
          image:"https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80",
          title:"Smart Classrooms"
        },
        {
          image:"https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1000&q=80",
          title:"Innovation Labs"
        },
        {
          image:"https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
          title:"Student Activities"
        },
        {
          image:"https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1000&q=80",
          title:"Sports Arena"
        }
      ].map((item,index)=>(

        <motion.div

          key={index}

          whileHover={{ scale:1.05 }}

          className="overflow-hidden rounded-3xl shadow-2xl group cursor-pointer"

        >

          <div className="relative">

            <img

              src={item.image}

              alt={item.title}

              className="w-full h-80 object-cover group-hover:scale-110 duration-700"

            />

            <div className="absolute inset-0 bg-black/40 group-hover:bg-blue-900/50 duration-500 flex items-end">

              <h3 className="text-white text-2xl font-bold p-8">

                {item.title}

              </h3>

            </div>

          </div>

        </motion.div>

      ))}

    </div>

  </div>

</section>
{/* ================= NEWS & EVENTS ================= */}

<section className="py-32 bg-slate-900 text-white">

<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-20">

<span className="uppercase tracking-[5px] text-yellow-400 font-bold">

Latest News

</span>

<h2 className="text-5xl font-black mt-5">

News & Upcoming Events

</h2>

</div>

<div className="grid lg:grid-cols-3 gap-8">

{[

{

date:"15 AUG",

title:"Annual Tech Fest 2026",

desc:"Join India's biggest innovation festival."

},

{

date:"20 SEP",

title:"Campus Placement Drive",

desc:"Top MNC companies will recruit students."

},

{

date:"10 OCT",

title:"International Research Conference",

desc:"Present your innovative research globally."

}

].map((item,index)=>(

<div

key={index}

className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:bg-blue-700 duration-300"

>

<h2 className="text-yellow-400 text-4xl font-black">

{item.date}

</h2>

<h3 className="text-2xl font-bold mt-6">

{item.title}

</h3>

<p className="text-gray-300 mt-5 leading-8">

{item.desc}

</p>

<button className="mt-8 bg-yellow-400 text-slate-900 px-6 py-3 rounded-full font-bold">

Read More

</button>

</div>

))}

</div>

</div>

</section>
{/* ================= FACULTY SECTION ================= */}

<section id="departments" className="py-32 bg-gradient-to-br from-white via-slate-50 to-blue-50">

<div className="max-w-7xl mx-auto px-6">

<motion.div

initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

transition={{duration:0.8}}

viewport={{once:true}}

className="text-center mb-20"

>

<span className="uppercase tracking-[5px] text-blue-700 font-bold">

Meet Our Faculty

</span>

<h2 className="text-5xl font-black text-slate-900 mt-5">

Experienced & Dedicated Professors

</h2>

<p className="text-gray-600 mt-6 text-lg max-w-3xl mx-auto">

Learn from highly qualified professors, researchers and industry experts dedicated to your academic and professional success.

</p>

</motion.div>

<div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

{[

{

name:"Dr. John Anderson",

role:"Professor - Computer Science",

image:"https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"

},

{

name:"Dr. Sarah Wilson",

role:"Professor - Artificial Intelligence",

image:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"

},

{

name:"Dr. Michael Brown",

role:"Professor - Electronics",

image:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80"

},

{

name:"Dr. Emily Davis",

role:"Professor - Civil Engineering",

image:"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"

}

].map((faculty,index)=>(

<motion.div

key={index}

whileHover={{

y:-12,

scale:1.04

}}

className="bg-white rounded-3xl shadow-2xl overflow-hidden"

>

<img

src={faculty.image}

className="w-full h-72 object-cover"

/>

<div className="p-8">

<h3 className="text-2xl font-bold">

{faculty.name}

</h3>

<p className="text-blue-700 mt-3">

{faculty.role}

</p>

<button className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-900 duration-300">

View Profile

</button>

</div>

</motion.div>

))}

</div>

</div>

</section>
{/* ================= ACHIEVEMENTS ================= */}

<section id="research" className="py-32 bg-slate-900 text-white">

<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-20">

<span className="uppercase tracking-[5px] text-yellow-400 font-bold">

Achievements

</span>

<h2 className="text-5xl font-black mt-5">

Recognized For Excellence

</h2>

</div>

<div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

{[

{

icon:"🏆",

number:"120+",

title:"National Awards"

},

{

icon:"🎖",

number:"250+",

title:"Research Publications"

},

{

icon:"🌎",

number:"35",

title:"Global Collaborations"

},

{

icon:"💼",

number:"500+",

title:"Industry Partners"

}

].map((item,index)=>(

<motion.div

key={index}

whileHover={{scale:1.05}}

className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 text-center"

>

<div className="text-6xl">

{item.icon}

</div>

<h2 className="text-5xl font-black text-yellow-400 mt-6">

{item.number}

</h2>

<p className="mt-5 text-xl">

{item.title}

</p>

</motion.div>

))}

</div>

</div>

</section>

{/* ================= FOOTER ================= */}

<footer id="contact" className="bg-slate-950 text-gray-300 pt-24 pb-10">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">

      {/* ABOUT */}
      <div>
        <h3 className="text-2xl font-black text-white">INSTITUTE</h3>
        <p className="text-sm text-gray-500 mt-1">Inspire • Learn • Grow</p>

        <p className="mt-6 leading-7 text-gray-400">
          Committed to academic excellence, innovation and research, preparing
          students to become future leaders across the globe.
        </p>

        <div className="flex gap-4 text-lg mt-6">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-700 duration-300 cursor-pointer">
            <FaFacebookF />
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-700 duration-300 cursor-pointer">
            <FaInstagram />
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-700 duration-300 cursor-pointer">
            <FaLinkedinIn />
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-700 duration-300 cursor-pointer">
            <FaYoutube />
          </div>
        </div>
      </div>

      {/* QUICK LINKS */}
      <div>
        <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4">
          {["About Us", "Academics", "Admissions", "Placements", "Research", "Campus Life"].map((link, index) => (
            <li key={index} className="hover:text-yellow-400 duration-300 cursor-pointer">
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* PROGRAMS */}
      <div>
        <h4 className="text-white font-bold text-lg mb-6">Programs</h4>
        <ul className="space-y-4">
          {["Computer Science", "Artificial Intelligence", "Electronics", "Civil Engineering", "Mechanical Engineering", "MBA & Management"].map((link, index) => (
            <li key={index} className="hover:text-yellow-400 duration-300 cursor-pointer">
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* CONTACT */}
      <div>
        <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>

        <div className="flex items-start gap-3 mb-5">
          <FaPhoneAlt className="mt-1 text-yellow-400" />
          <div>
            <p>+91 9876543210</p>
            <p>+91 9123456780</p>
          </div>
        </div>

        <div className="flex items-start gap-3 mb-5">
          <FaEnvelope className="mt-1 text-yellow-400" />
          <p>info@institute.edu</p>
        </div>

        <div className="flex items-start gap-3">
          <FaUserGraduate className="mt-1 text-yellow-400" />
          <p>123 Education Avenue, Knowledge Park, Bengaluru, Karnataka 560001</p>
        </div>
      </div>

    </div>

    <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
      <p>© 2026 Institute. All rights reserved.</p>
      <div className="flex gap-6">
        <span className="hover:text-yellow-400 cursor-pointer duration-300">Privacy Policy</span>
        <span className="hover:text-yellow-400 cursor-pointer duration-300">Terms of Service</span>
      </div>
    </div>

  </div>

</footer>

{/* ================= FLOATING ENQUIRY BUTTON (unique touch) ================= */}

<motion.button
  onClick={openEnquiry}
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  whileHover={{ scale: 1.08 }}
  transition={{ type: "spring", stiffness: 260, damping: 20 }}
  className="fixed bottom-8 right-8 z-50 bg-yellow-400 text-slate-900 font-bold px-6 py-4 rounded-full shadow-2xl flex items-center gap-3"
>
  <span className="relative flex h-3 w-3">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-700 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-700"></span>
  </span>
  Enquire Now
</motion.button>

{/* ================= ENQUIRY MODAL (the new unique feature) ================= */}

{showEnquiry && (

  <div
    onClick={() => setShowEnquiry(false)}
    className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center px-6 py-10"
  >

    <motion.div
      onClick={(e) => e.stopPropagation()}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="bg-white rounded-3xl w-full max-w-md p-10 relative shadow-2xl max-h-[90vh] overflow-y-auto"
    >

      <button
        onClick={() => setShowEnquiry(false)}
        className="absolute top-6 right-6 text-2xl text-gray-400 hover:text-slate-900 duration-300"
      >
        <FaTimes />
      </button>

      {!formSubmitted ? (

        <>
          <span className="uppercase tracking-[3px] text-blue-700 font-bold text-sm">
            Get Started
          </span>

          <h2 className="text-3xl font-black text-slate-900 mt-3">
            Quick Enquiry
          </h2>

          <p className="text-gray-500 mt-3">
            Fill this in and our admissions counselor will reach out within 24 hours.
          </p>

          <div className="mt-8 flex flex-col gap-5">

            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => handleFormChange("name", e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:border-blue-700 duration-300"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => handleFormChange("phone", e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:border-blue-700 duration-300"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => handleFormChange("email", e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:border-blue-700 duration-300"
            />

            <select
              value={formData.course}
              onChange={(e) => handleFormChange("course", e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:border-blue-700 duration-300 text-gray-600"
            >
              <option value="">Interested Program (optional)</option>
              <option>Computer Science & Engineering</option>
              <option>Artificial Intelligence</option>
              <option>Electronics & Communication</option>
              <option>Civil Engineering</option>
              <option>Mechanical Engineering</option>
              <option>MBA & Management</option>
            </select>

            <button
              onClick={handleFormSubmit}
              disabled={!formData.name || !formData.phone}
              className="w-full bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-full hover:bg-blue-900 duration-300 mt-2"
            >
              Submit Enquiry
            </button>

          </div>
        </>

      ) : (

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center py-4"
        >

          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
            className="w-20 h-20 rounded-full bg-green-100 text-green-600 text-4xl flex items-center justify-center mx-auto"
          >
            ✓
          </motion.div>

          <h2 className="text-2xl font-black text-slate-900 mt-6">
            You're One Step Closer! 🎉
          </h2>

          <p className="text-gray-500 mt-3">
            Thanks {formData.name || "there"}! A counselor will call you within 24 hours.
          </p>

          <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-5">
            <p className="text-sm text-gray-500">Your Unique Applicant ID</p>
            <p className="text-2xl font-black text-blue-700 tracking-wider mt-1">
              {applicantId}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Save this — you can quote it when our counselor calls.
            </p>
          </div>

          <button
            onClick={() => setShowEnquiry(false)}
            className="w-full mt-8 bg-yellow-400 text-slate-900 font-bold py-4 rounded-full hover:scale-105 duration-300"
          >
            Continue Exploring
          </button>

        </motion.div>

      )}

    </motion.div>

  </div>

)}

</div>

)

}
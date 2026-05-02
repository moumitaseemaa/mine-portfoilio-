import Container from "./layouts/Container";
import bannerImage from "../assets/images/bannerImage.png";
import { Link } from "react-router-dom";
import { Code, Award, Users, Zap } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="bg-primary">
      <Container className={"px-4 xl:px-0 topBottomPadding resTopBottomPadding"}>

        <div className="mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT SIDE */}
          <div className="flex flex-col items-center lg:items-start gap-6">

            {/* Wrapper (IMPORTANT for same width) */}
            <div className="w-full max-w-[380px]">

              {/* IMAGE */}
              <div className="w-full aspect-[4/5] bg-secondary border-4 border-primary overflow-hidden rounded-2xl">
                <img
                  src={bannerImage}
                  alt="banner"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* STATS */}
              <div className="grid grid-cols-2 gap-4 mt-4">
                <StatCard icon={<Code />} number="50+" label="Projects Completed" />
                <StatCard icon={<Award />} number="1+" label="Years Experience" />
                <StatCard icon={<Users />} number="30+" label="Happy Clients" />
                <StatCard icon={<Zap />} number="100%" label="Client Satisfaction" />
              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col justify-center space-y-6 text-center lg:text-left">

            <p className="text-cyan-400 text-xl font-medium tracking-widest">
              ABOUT ME
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              <span className="text-gray-300">Crafting Digital</span> <br />
              <span className="text-cyan-400">Experiences</span>
            </h2>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              I'm a passionate UI/UX Designer with a strong interest in creating intuitive and user-centered digital experiences.
            </p>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              I specialize in designing clean, modern, and responsive interfaces using tools like Figma and design systems.
            </p>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              When I'm not designing, I enjoy exploring new design trends and improving my skills.
            </p>

            <Link
              to="https://drive.google.com/file/d/1TuqiQ03AQXoTFMfp6b9K6vSUMFj-EAso/view"
              target="_blank"
              className="flex justify-center lg:justify-start"
            >
              <button className="buttonStyle bg-secondary border-transparent text-black hover:bg-cyan-600">
                My Resume
              </button>
            </Link>

          </div>
        </div>
      </Container>
    </section>
  );
};

const StatCard = ({ icon, number, label }) => {
  return (
    <div className="w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 hover:border-cyan-500 transition duration-300">

      <div className="text-cyan-400 mb-2">{icon}</div>

      <h3 className="text-lg sm:text-xl font-bold text-white/90">
        {number}
      </h3>

      <p className="text-gray-400 text-xs sm:text-sm">
        {label}
      </p>
    </div>
  );
};

export default About;
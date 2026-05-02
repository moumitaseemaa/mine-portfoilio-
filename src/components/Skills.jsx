
import Container from "./layouts/Container";
import Heading from "./layouts/Heading";
import SkillCard from "./SkillCard";
import { Palette, Search, PenTool, Layers } from "lucide-react";

const Skills = () => {
  return (
    <section id="skills" className="bg-primary z-50">
      <Container className="topBottomPadding resTopBottomPadding px-4 xl:px-0">
        <div className="mx-auto text-center">

          {/* TOP TEXT */}
          <Heading
            title={"My Skills"}
            className={"text-center text-secondary"}
          />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white/90 mt-4">
            What I Bring to{" "}
            <span className="text-cyan-400">The Table</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            A comprehensive skill set covering modern web development, from
            pixel-perfect UIs to robust backend systems
          </p>

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">

            <SkillCard
              icon={<Palette />}
              title="UI/UX Design"
              color="cyan"
              items={[
                "User Interface Design",
                "User Experience Design",
                "Wireframing",
              ]}
            />

            <SkillCard
              icon={<PenTool />}
              title="Design Tools"
              color="pink"
              tags={["Figma", "FigJam", "Adobe XD"]}
            />

            <SkillCard
              icon={<Search />}
              title="UX Research"
              color="green"
              items={[
                "User Research",
                "User Flow",
                "Usability Testing",
              ]}
            />

            <SkillCard
              icon={<Layers />}
              title="Prototyping"
              color="orange"
              numbered
              items={[
                "Interactive Prototype",
                "Interactive Prototype",
                "Interactive Prototype",
              ]}
            />

          </div>
        </div>
      </Container>
    </section>
  );
};

export default Skills;

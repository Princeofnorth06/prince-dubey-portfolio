import { ArtifactCaptions } from "@/components/bench/ArtifactCaptions";
import { HeroIdentity } from "@/components/hero/HeroIdentity";
import { Achievements } from "@/components/sections/Achievements";
import { ClassNitiSlice } from "@/components/sections/ClassNitiSlice";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { Skills } from "@/components/sections/Skills";
import { SelectedWorkList } from "@/components/work/SelectedWorkList";
import { OtherGithub } from "@/components/sections/OtherGithub";

export default function Home() {
  return (
    <main id="main">
      <HeroIdentity />
      <ArtifactCaptions />
      <SelectedWorkList />
      <OtherGithub />
      <ClassNitiSlice />
      <ExperienceList />
      <Skills />
      <Achievements />
      <Education />
      <Contact />
    </main>
  );
}

import { Backdrop } from "@/components/atmosphere/Backdrop";
import { SpatialField } from "@/components/space/SpatialField";
import { FloatingMascot } from "@/components/mascot/FloatingMascot";
import { HeroIdentity } from "@/components/hero/HeroIdentity";
import { Achievements } from "@/components/sections/Achievements";
import { ClassNitiSlice } from "@/components/sections/ClassNitiSlice";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { Skills } from "@/components/sections/Skills";
import { ProductShowcase } from "@/components/showcase/ProductShowcase";
import { SelectedWorkList } from "@/components/work/SelectedWorkList";
import { OtherGithub } from "@/components/sections/OtherGithub";

export default function Home() {
  return (
    <main id="main">
      <Backdrop />
      <SpatialField />
      <FloatingMascot />
      <HeroIdentity />
      <ProductShowcase />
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

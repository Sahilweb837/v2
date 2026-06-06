import Hero from "@/components/home/Hero";
import Statistics from "@/components/home/Statistics";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import PlacementSection from "@/components/home/PlacementSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <Statistics />
      <FeaturedCourses />
      <PlacementSection />
    </div>
  );
}

import AboutSplitSection from "@/components/AboutSplitSection";
import MetricsSection from "@/components/MetricsSection";
import HomeClient from "@/components/HomeClient";

export default function HomePage() {
  return (
    <HomeClient
      aboutSection={<AboutSplitSection />}
      metricsSection={<MetricsSection />}
    />
  );
}

import HeroSection from '../../components/HeroSection';
import Trending from '../../components/Trending';
import Categories from '../../components/Categories';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <HeroSection />
      <Trending />
      <Categories />
    </div>
  );
}

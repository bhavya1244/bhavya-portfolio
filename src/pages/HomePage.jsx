import React from 'react';
import HeroCover from '../components/HeroCover';
import StudioHub from '../components/StudioHub';
import ShowcaseTrack from '../components/ShowcaseTrack';
import Footer from '../components/Footer';

export default function HomePage({
  activeCategory,
  setActiveCategory,
  onOpenProject
}) {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategoryFromHub = (category) => {
    setActiveCategory(category);
    scrollToId('showcase');
  };

  return (
    <div className="page-transition">
      <HeroCover onScrollToHub={() => scrollToId('hub')} />

      <StudioHub
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategoryFromHub}
        onOpenProject={onOpenProject}
        onScrollToFooter={() => scrollToId('footer')}
      />

      <ShowcaseTrack
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onScrollToHub={() => scrollToId('hub')}
        onScrollToFooter={() => scrollToId('footer')}
        onOpenProject={onOpenProject}
      />

      <Footer onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </div>
  );
}

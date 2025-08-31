export default function HeroSection() {
  return (
    <section className="relative h-[500px] bg-cover bg-center" style={{ backgroundImage: 'url(/hero.jpg)' }}>
      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-start p-10">
        <h1 className="text-5xl font-bold -mt-10 ">Watch the Latest Movies & Shows</h1>
        <p className="mt-10 text-lg">Stream anywhere, anytime, on any device.</p>
        
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
      <section className='flex flex-col justify-center items-center bg-white mx-auto container'>
        <div>
          <h1 className='text-4xl font-bold tracking-tighter py-8'>stepLy</h1>
        </div>
        <div className="py-5 max-w-3xl max-h-[400px] w-full">
          <video autoPlay loop muted playsInline className='w-full h-full object-cover rounded-lg shadow-2xl shadow-gray-400/50'>
            {/* Fallback for browsers that don't support video */}
            <source src="/videos/forgetwifi.mp4" type="video/mp4" />
            <source src="/videos/forgetwifi.webm" type="video/webm" />
            <p>Your browser doesn't support video playback.</p>
          </video>
        </div>
      </section>
  );
}

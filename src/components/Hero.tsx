import photo from '../assets/paul.webp';
import ClusterBoard from './ClusterBoard';

const Hero = () => (
  <section id="top" className="relative overflow-hidden bg-field text-white">
    <div className="page relative">
      <svg className="pointer-events-none absolute inset-y-0 left-1/2 hidden h-full w-[1600px] -translate-x-1/2 md:block" viewBox="0 0 1600 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <path className="lead" d="M1610 150 C1420 150 1440 330 1250 330 S1090 90 960 190 S900 520 1010 660" />
      </svg>
      <div className="relative grid items-end gap-x-8 md:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:grid-cols-[minmax(0,1fr)_27rem]">
        <div className="pb-8 pt-10 md:pb-16 md:pt-16">
          <h1 className="text-[clamp(3.6rem,11vw,8.5rem)] font-black leading-[0.86] tracking-[-0.045em]">
            Paul<br />Kimani
          </h1>
          <p className="mt-7 max-w-[34ch] text-xl font-medium leading-snug sm:text-2xl">
            DevOps and support engineer in Nairobi. I automate how software ships, and I track down what breaks.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn bg-cable text-[#08262a]">See my work</a>
            <a href="#contact" className="btn border-2 border-white/70 text-white hover:bg-white/10">Get in touch</a>
          </div>
        </div>
        <img
          src={photo}
          width={573}
          height={900}
          alt="Paul Kimani in a navy suit and light blue shirt"
          className="mx-auto -mb-10 h-auto w-[64%] max-w-[17rem] self-end md:mx-0 md:-mb-24 md:w-full md:max-w-none"
        />
      </div>
    </div>
    <ClusterBoard />
  </section>
);

export default Hero;

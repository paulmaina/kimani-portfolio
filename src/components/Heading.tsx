const Heading = ({ title, text }: { title: string; text?: string }) => (
  <div className="mx-auto mb-14 max-w-3xl text-center">
    <h2 className="text-4xl font-semibold sm:text-5xl">{title}</h2>
    <div className="grad mx-auto mt-5 h-[3px] w-14 rounded-full" />
    {text && <p className="mt-6 text-lg text-muted [text-wrap:balance]">{text}</p>}
  </div>
);

export default Heading;

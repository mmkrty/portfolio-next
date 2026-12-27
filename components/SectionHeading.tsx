interface SectionHeadingProps {
  title: string;
}

function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <h2 className="text-3xl font-semibold mb-8 underline decoration-solid decoration-primary_yellow decoration-8 underline-offset-8">
      {title}
    </h2>
  );
}

export default SectionHeading;

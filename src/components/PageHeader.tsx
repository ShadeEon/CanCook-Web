interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="border-b-2 border-stone-900 pb-6">
      <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 max-w-xl text-lg text-stone-600">{description}</p>
    </header>
  );
}

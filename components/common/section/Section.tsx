interface SectionProps {
    title: string;
    children: React.ReactNode;
  }
  
  export function Section({ title, children }: SectionProps) {
    return (
      <section className="mb-10">
       
        {children}
      </section>
    );
  }
  
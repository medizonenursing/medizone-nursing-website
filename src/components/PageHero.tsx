import { Star } from "lucide-react";

interface PageHeroProps {
  icon: React.ReactNode;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlightedWords: string[];
}

const PageHero = ({
  icon,
  badge,
  title,
  subtitle,
  description,
  highlightedWords,
}: PageHeroProps) => {
  return (
    <section className="relative pt-20 pb-12 bg-gradient-to-br from-slate-50 via-[#ee7f1a]/5 to-[#1ba3e5]/5">
      <div className="container px-4 mx-auto">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Left Column - Title */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-3 text-[#334155] px-4 py-2 rounded-full text-sm font-bold mb-4 border border-[#ee7f1a]/40 shadow-lg">
              {icon}
              <span>{badge}</span>
              <Star className="w-3 h-3 text-yellow-500 fill-current" />
            </div>
            <h1 className="mb-4 text-4xl font-black leading-tight lg:text-5xl text-slate-900">
              {title}
              {subtitle && (
                <span className="bg-[#ee7f1a] bg-clip-text text-transparent">
                  {" "}
                  {subtitle}
                </span>
              )}
            </h1>
          </div>

          {/* Right Column - Description */}
          <div className="text-center lg:text-left">
            <p className="text-lg font-medium leading-relaxed lg:text-xl text-slate-600">
              {description.split(" ").map((word, index) => {
                const isHighlighted = highlightedWords.some((highlighted) =>
                  word.toLowerCase().includes(highlighted.toLowerCase())
                );
                return (
                  <span key={index}>
                    {isHighlighted ? (
                      <span className="text-[#ee7f1a] font-bold">{word}</span>
                    ) : (
                      word
                    )}
                    {index < description.split(" ").length - 1 ? " " : ""}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;

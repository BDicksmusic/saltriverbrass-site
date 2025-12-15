interface HeroBannerProps {
  title: string;
  subtitle?: string;
  imageDescription: string;
  height?: "short" | "medium" | "tall";
}

export default function HeroBanner({
  title,
  subtitle,
  imageDescription,
  height = "medium",
}: HeroBannerProps) {
  const heightClasses = {
    short: "h-48 md:h-64",
    medium: "h-64 md:h-80",
    tall: "h-80 md:h-[500px]",
  };

  return (
    <div className={`relative ${heightClasses[height]} overflow-hidden`}>
      {/* Background Placeholder */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80"
        style={{
          backgroundImage: `
            linear-gradient(to bottom, rgba(45, 74, 62, 0.7), rgba(45, 74, 62, 0.85)),
            linear-gradient(135deg, #2d4a3e 0%, #1a2e26 50%, #2d4a3e 100%)
          `,
        }}
      />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Stage Lights Effect */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-yellow-500/10 to-transparent transform -skew-x-12" />
        <div className="absolute top-0 right-1/3 w-24 h-full bg-gradient-to-b from-pink-500/10 to-transparent transform skew-x-12" />
        <div className="absolute top-0 right-1/4 w-20 h-full bg-gradient-to-b from-accent/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        {subtitle && (
          <p className="text-accent text-lg md:text-xl font-medium mb-4 animate-fade-in-up">
            {subtitle}
          </p>
        )}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider animate-fade-in-up animation-delay-200">
          {title}
        </h1>
        
        {/* Decorative Line */}
        <div className="mt-6 flex items-center gap-4 animate-fade-in-up animation-delay-400">
          <div className="w-16 h-0.5 bg-accent" />
          <div className="w-3 h-3 bg-accent rotate-45" />
          <div className="w-16 h-0.5 bg-accent" />
        </div>
      </div>

      {/* Image Credit Tooltip */}
      <div className="absolute bottom-4 right-4 group">
        <div className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center cursor-help hover:bg-white/30 transition-colors">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div className="absolute bottom-full right-0 mb-2 w-64 p-3 bg-black/90 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <p className="font-semibold text-accent mb-1">Placeholder Image</p>
          <p className="text-white/80">{imageDescription}</p>
        </div>
      </div>
    </div>
  );
}


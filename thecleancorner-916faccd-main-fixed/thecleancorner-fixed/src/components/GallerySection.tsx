const galleryItems = [
  {
    before: "https://images.unsplash.com/photo-1484101403633-571e0e1b87e2?w=600&h=400&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&h=400&fit=crop&auto=format",
    label: "Living Room",
  },
  {
    before: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&auto=format",
    label: "Bathroom",
  },
  {
    before: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=600&h=400&fit=crop&auto=format",
    label: "Kitchen",
  },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          See the <span className="text-gradient">Difference</span>
        </h2>
        <p className="text-muted-foreground text-center text-lg mb-16 max-w-2xl mx-auto">
          Real results from real home transformations
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <div key={index} className="group relative">
              <div className="relative overflow-hidden rounded-2xl border border-border shadow-lg">
                {/* Before image */}
                <div className="relative">
                  <img 
                    src={item.before} 
                    alt={`${item.label} before cleaning`}
                    className="w-full h-56 object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <span className="absolute top-3 left-3 bg-muted/90 text-muted-foreground px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                    Before
                  </span>
                </div>
                
                {/* After image */}
                <div className="absolute inset-0">
                  <img 
                    src={item.after} 
                    alt={`${item.label} after cleaning`}
                    className="w-full h-56 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm">
                    After
                  </span>
                </div>
              </div>
              <p className="text-center mt-4 text-lg font-semibold">{item.label}</p>
              <p className="text-center text-sm text-muted-foreground">Hover to see results</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
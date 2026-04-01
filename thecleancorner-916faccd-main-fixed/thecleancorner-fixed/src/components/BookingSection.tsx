const BookingSection = () => {
  return (
    <section id="booking" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Book Your <span className="text-gradient">Cleaning</span>
        </h2>
        <p className="text-muted-foreground text-center text-lg mb-12 max-w-2xl mx-auto">
          Schedule your cleaning service online in just a few clicks
        </p>
        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden bg-card border border-border shadow-lg">
          <iframe
            src="https://thecleancorner.bookingkoala.com/booknow?embed=true"
            style={{ border: "none", height: "1000px" }}
            width="100%"
            scrolling="yes"
            title="Book a cleaning service"
          />
        </div>
      </div>
    </section>
  );
};

export default BookingSection;

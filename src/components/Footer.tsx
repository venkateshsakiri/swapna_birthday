import { Mail, MapPin } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="night-bg border-t border-border/40">
      <div className="container max-w-5xl mx-auto px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3 text-center md:text-left">
          <div>
            <h3 className="font-display text-2xl text-gradient mb-2">
              For Swapna
            </h3>
            <p className="text-sm text-muted-foreground font-light">
              A little corner of the internet, made with love for a wonderful soul.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Mail className="w-4 h-4 text-primary" />
                <a
                  href="mailto:techlogic9966@gmail.com"
                  className="hover:text-primary transition-colors"
                >
                  techlogic9966@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Hyderabad, 500049</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-3">A Note</h4>
            <p className="text-sm text-muted-foreground font-light italic">
             "Loving you is the greatest gift of my life — thank you for being mine."
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/30 text-center text-xs text-muted-foreground/70 font-light">
          © {year} Made with <span className="text-accent">❤</span> For My Love·
          All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

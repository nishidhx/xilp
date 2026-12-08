import { Container } from "../common/container";
import { VisitorCounter } from "../common/visitor-counter";
import { Socials } from "../personal/social-buttons";

export const Footer = () => {
  return (
    <footer className="relative z-10 w-full mt-10 bg-[#161515]/90 light:bg-white/90 backdrop-blur-sm border-t border-white/[0.08] light:border-black/[0.08] py-10">
      <Container>
        <div className="flex flex-col items-center sm:items-start gap-6">
          <div>
            <h1 className="text-sm text-secondary text-center sm:text-start light:text-black">Connect with me.</h1>
            <Socials className="text-secondary" />
          </div>

          <div className="w-full border-t border-white/[0.08] light:border-black/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground text-secondary light:text-black text-center sm:text-left">
              © 2026 Nishidh Singh. All rights reserved.
            </p>
            <VisitorCounter />
          </div>
        </div>
      </Container>
    </footer>
  );
};

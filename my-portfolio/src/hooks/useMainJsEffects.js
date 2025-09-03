import { useEffect } from "react";
import Typed from "typed.js";

export default function useMainJsEffects() {
  useEffect(() => {
    // Sticky Navbar
    const handleScroll = () => {
      const navbar = document.querySelector(".navbar");
      if (window.scrollY > 20) {
        navbar?.classList.add("sticky");
      } else {
        navbar?.classList.remove("sticky");
      }

      // Scroll Up Button
      const scrollUpBtn = document.querySelector(".scroll-up-btn");
      if (window.scrollY > 500) {
        scrollUpBtn?.classList.add("show");
      } else {
        scrollUpBtn?.classList.remove("show");
      }

      // Animate cards and grids
      document.querySelectorAll(".services .serv-content .card, .img-grid").forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          card.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // Typed.js
    const typed1 = new Typed(".typing", {
      strings: ["Web-Developer", "Web-Designer", "Tired-Student"],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
    });
    const typed2 = new Typed(".typing-2", {
      strings: ["Web-Developer", "Web-Designer", "Tired-Student"],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
    });

    // Menu toggle
    const menuBtn = document.querySelector(".menu-btn");
    const menu = document.querySelector(".navbar .menu");
    const menuIcon = document.querySelector(".menu-btn i");
    menuBtn?.addEventListener("click", () => {
      menu?.classList.toggle("active");
      menuIcon?.classList.toggle("active");
    });

    // Scroll up button click
    const scrollUpBtn = document.querySelector(".scroll-up-btn");
    scrollUpBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });

    // Smooth scroll for menu links
    document.querySelectorAll(".navbar .menu li a").forEach(link => {
      link.addEventListener("click", () => {
        document.documentElement.style.scrollBehavior = "smooth";
      });
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      typed1.destroy();
      typed2.destroy();
    };
  }, []);
}
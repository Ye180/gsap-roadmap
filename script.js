import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger); //Enregistre le plugin pour qu'il soit utilisable par gsap

gsap.to(".boite", {
	duration: 1,
	x: 200,
	ease: Power1.inOut,
	scrollTrigger: {
		trigger: ".boite",
		start: "top center",
	},
});

gsap.fromTo(
	".another-element",
	{
		opacity: 0,
		y: 50,
	},
	{ opacity: 1, y: 0, duration: 0.8, delay: 0.5 },
);

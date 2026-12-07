import type { NavLink, NowItem, Profile, SocialLink } from "../types";

export const profile: Profile = {
  name: "Rihaan",
  role: "Computer Engineering student",
  location: "Birmingham, UK",
  email: "hashmanirihaan@gmail.com",
  description:
    "Computer Engineering student at the University of Birmingham building autonomous exploration systems, machine-learning research tools, custom 3D worlds and Rust game engines.",
  heroKicker: "Computer Engineering, University of Birmingham",
  heroTitle: "Hi, I'm Rihaan.",
  heroIntro:
    "I'm working on an underwater autonomy simulator, a voxel engine in Rust, and machine-learning tools that check whether a result holds up before I believe it.",
  aboutBody: [
    "I pick projects in fields I don't know yet and build them until they run and can be measured. Strata meant learning wgpu and spreading chunk generation across CPU cores. AETHER meant learning all the ways a trading backtest can mislead you. ABYSS meant planning survey missions over real seafloor data, with two teammates, in 24 hours.",
    "I care about the interface as much as the code underneath: Mission Control for ABYSS and the dashboards in AETHER and RIGtracker are how other people understand the work. Each case study lists what the project can't do yet next to what it can.",
  ],
  contactHeading: "Get in touch",
  contactBody:
    "If you're working on robotics, ML or systems software and want to talk, email me or use the form.",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Rihaan5126", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rihaan-hashmani-2035a82b7",
    icon: "linkedin",
  },
  { label: "Email", href: "mailto:hashmanirihaan@gmail.com", icon: "email" },
];

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const nowItems: NowItem[] = [
  {
    title: "Hardware-agnostic underwater autonomy",
    body: "Turning the ABYSS simulation prototype into an autonomy layer that doesn't care which vehicle it runs on.",
  },
  {
    title: "Evaluation-driven ML",
    body: "Checking whether a result is real before trusting it: leakage, selection bias, fair baselines.",
  },
  {
    title: "Systems performance",
    body: "Profiling, parallel workloads and GPU rendering, mostly inside Strata.",
  },
];

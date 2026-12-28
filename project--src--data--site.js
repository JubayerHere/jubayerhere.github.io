// ============================================================
// Every word on the site lives in this file.
//
// Inside any text you can write:
//   **bold**   *italic*
//   {{label}}            a link, looked up in LINKS below
//   {{label|address}}    a link to any address, or to #a-section
//   [[a note]]           handwriting, for the jokes
// ============================================================

export const LINKS = {
  "Kennesaw State University": "https://www.kennesaw.edu/",
  "Dr. Chenyu Wang": "https://chenyuwang.me/about/",
  "BRAC University": "https://www.bracu.ac.bd/",
  "Dr. Md Sadek Ferdous": "https://msferdous.info/",
  "Google Scholar": "https://scholar.google.com/citations?user=MatEs3EAAAAJ",
  LinkedIn: "https://www.linkedin.com/in/jubayerhossain9999/",
  GitHub: "https://github.com/Lycanthrope8",
};

// The CV file in the public folder. If there isn't one, set this to null and the
// site will point to the CV page instead of offering a download.
export const CV_PDF = "/Jubayer_Hossain_CV.pdf";

export const SITE = {
  // Where the site lives, for example "https://example.com". Social previews need
  // it. Hosted on Vercel it can stay empty, because Vercel fills it in.
  address: "https://jubayerhere.github.io",
  title: "Jubayer Hossain | Ph.D. Student in Computer Science",
  description:
    "Jubayer Hossain is a Ph.D. student at Kennesaw State University. He studies computer vision, mostly 3D perception and scene understanding, and multimodal AI agents.",
  lastUpdated: "December 2026",
};

// The choices behind the little window, in this order. New visitors see the first.
// Colors are at the top of src/app/globals.css. The drawings are in
// src/app/components/theme/.
export const THEMES = [
  { id: "butter", name: "Butter", note: "the default" },
  { id: "matcha", name: "Matcha", note: "my favorite" },
  { id: "black-coffee", name: "Black coffee", note: "my daily cup" },
];
export const THEME_HINT = "What can I get you?";
export const THEME_HINT_PHONE = "Coffee";

// ------------------------------------------------------------
// Home
// ------------------------------------------------------------

export const PROFILE = {
  name: "Jubayer Hossain",
  role: "Ph.D. student in Computer Science at {{Kennesaw State University}}",
  email: "jhossai3@students.kennesaw.edu",
};

// The first paragraph is set slightly larger than the rest.
export const INTRO = [
  "I study how machines understand the spaces around us. I’m especially interested in what happens when they get something wrong. Can we simply tell them what to fix, or do they need another look?",
  "I work with {{Dr. Chenyu Wang}} on computer vision, mostly **3D perception and scene understanding**, and on multimodal AI agents.",
  "Before moving to Georgia, I worked with {{Dr. Md Sadek Ferdous}} at {{BRAC University}} in Dhaka on how distributed systems decide {{who gets access to what|#access-control}}.",
];

// The round photo shows `front` first and turns over to `back`.
export const PHOTO = {
  front: {
    src: "/photos/jubayer-and-the-cat.webp",
    alt: "Jubayer by a sunny window, smiling at his phone, with a white cat sitting beside him.",
    hint: "tap to turn over", // only on touchscreens
  },
  back: {
    src: "/photos/the-cat.webp",
    alt: "Close-up of the white cat, eyes shut, with someone’s finger resting on the cat’s head.",
    note: "my research assistant",
  },
};

export const WORKING_ON = [
  "{{Second Eyes Edge|#second-eyes-edge}}. If your headset can only see part of an object, where should a drone go to get a better view? For now, I use a smartphone in place of the drone. [[it does not fly]]",
  "{{SceneTune|#scenetune}}. If I tell an AI agent “the sofa is against the wall,” how can it tell which part of the 3D model to fix and what to leave alone?",
  "{{Shared anchors|#anchor-registry}}. When two people in mixed reality share a note pinned to the same spot, who gets to move it?",
];
export const SKETCHES_LINK =
  "{{Try the interactive room sketches|#second-eyes-edge}}";

// The handwritten sentence is three notes in a row, so it can wrap on a phone.
export const OUTSIDE = [
  "I love traveling. It doesn’t take much to convince me to go trekking or camping. Some of my favorite memories involve muddy trails and camping tents with my friends. I’ve been to India, Vietnam, and the Maldives, and I’m hoping to explore more of the US while I’m here. I also love playing football. [[The one you]] [[actually play]] [[with your feet.]] I think I’m a pretty good attacking midfielder. I know I’m a terrible goalkeeper.\nYou can find a few photos from my travels in {{Postcards|#postcards}}.",
  "During my undergraduate years, I was the Director of IT at BRAC University Adventure Club. I helped manage the club’s online presence, guided junior members in organizing events, and led fellow students on treks to waterfalls in remote parts of Bangladesh.",
];

// Newest first. `month` can be left out.
export const NEWS = [
  {
    year: 2026,
    items: [
      {
        emoji: "⏳",
        text: "Submitted **Agentic Spatial Anchor Governance in Multi-User Mixed Reality** to the *IEEE Internet of Things Journal*. It’s under review.",
      },
      {
        emoji: "🎓",
        month: "May",
        text: "Passed my Ph.D. **Oral Depth Exam**.",
      },
      {
        emoji: "📄",
        month: "April",
        text: "Our paper {{Blockchain-Based Spatial Registry and Management in Multi-User Mixed Reality|https://ieeexplore.ieee.org/document/11662632}} was accepted at **IEEE ICCCN 2026** in Honolulu.",
      },
    ],
  },
  {
    year: 2025,
    items: [
      {
        emoji: "✈️",
        month: "August",
        text: "Moved to **Marietta, Georgia, USA**, and started my **Ph.D.** at {{Kennesaw State University}} with {{Dr. Chenyu Wang}}.",
      },
      {
        emoji: "👋",
        month: "July",
        text: "Concluded my **Research Assistant** position at {{BRAC University}}.",
      },
      {
        emoji: "💍",
        month: "April",
        text: "Got married! [[accepted, no revisions]]",
      },
      {
        emoji: "📄",
        month: "April",
        text: "Our paper {{Decentralized Access Control using Hyperledger Fabric|https://ieeexplore.ieee.org/document/11126662}} was accepted at **IEEE COMPSAC 2025**, in the Security, Privacy & Trust in Computing track.",
      },
      {
        emoji: "🎉",
        month: "February",
        text: "Got accepted to the **Ph.D. program in Computer Science** at {{Kennesaw State University}}.",
      },
      {
        emoji: "🔬",
        month: "January",
        text: "Started as a **Research Assistant** at {{BRAC University}} with {{Dr. Md Sadek Ferdous}}.",
      },
    ],
  },
];

// The last words on Home.
export const CLOSING =
  "My wife thought the first version of this website looked too professional. This is the revised submission.";

// ------------------------------------------------------------
// Research. `sketch` picks the drawing, and `label` is the quiet line above it.
// Use `image` for a picture instead.
// ------------------------------------------------------------

export const RESEARCH_INTRO =
  "What I’ve worked on so far, newest first. The room is only a drawing to explain the ideas. Real rooms are messier.";

export const PROJECTS = [
  {
    id: "second-eyes-edge",
    name: "Second Eyes Edge",
    status: "ongoing, 2026",
    sketch: "map",
    label:
      "Illustration of how different views add coverage. The percentages describe this drawing, not the prototype.",
    text: [
      "A mixed reality headset only knows the parts of a room its wearer has looked at. The plan is for a drone’s camera to map the rest in 3D. The current prototype uses a smartphone camera in place of the drone, along with a Meta Quest 3, **MASt3R-SLAM** for the geometry and **SpatialLM** for the layout.",
      "I’ve experimented with different ways of sampling the points and studied how they change the resulting layout. The question that interests me most now is when the system needs another look, and when it could make better use of what it has already captured. I hope to extend this to a camera that chooses its own next view.",
    ],
  },
  {
    id: "scenetune",
    name: "SceneTune",
    status: "ongoing, 2026",
    sketch: "fix",
    label:
      "Illustration of the idea. The three corrections are preset, and no AI is running in this drawing.",
    text: [
      "3D layouts often come out nearly right, with one object in the wrong place. SceneTune is ongoing research into corrections that the evidence supports. You describe the mistake in a sentence, and a **multimodal AI agent** uses the camera images and the point cloud to correct that object and leave the rest alone. I’m designing experiments to measure how accurate the corrections are, and how much human guidance each kind of error needs.",
    ],
  },
  {
    id: "anchor-registry",
    name: "Governed Spatial Anchor Registry",
    status: "2026",
    sketch: "share",
    text: [
      "In shared mixed reality, virtual things are pinned to real places with spatial anchors, and usually a single vendor’s cloud keeps track of them. We built a registry on a **permissioned blockchain** instead. An anchor goes live only after both organizations sharing the space approve it, and every step stays on record.",
      "The prototype runs on Unity, Meta Quest 3 and **Hyperledger Fabric**, with YOLOv11, OpenCV, ArUco and AprilTag to find objects and their poses. Approvals didn’t slow the headset’s rendering, and tuning one ledger setting cut the wait by about 70%, from 5.4 to 1.6 seconds.",
      "More recently I tested five LLMs on managing these anchors. With **adaptive disclosure** they reached comparable accuracy using about 50% fewer prompt tokens.",
    ],
    papers: ["anchors-iotj", "anchors-icccn"],
  },
  {
    id: "access-control",
    name: "Decentralized Access Control",
    status: "B.Sc. thesis, 2024",
    image: {
      src: "/research/DecentralizedAccessControl.png",
      width: 482,
      height: 546,
      alt: "Architecture diagram: a user reaches a gateway, which checks with an identity provider and then with four chaincode components, PEP, PDP, PAP and PIP, that share a Hyperledger Fabric ledger.",
    },
    text: [
      "Many access control systems follow the **XACML** standard, with the parts that decide, enforce, administer and inform all managed in one place. That place becomes a single point of failure.",
      "For my thesis at {{BRAC University}}, we spread those four parts across the nodes of a **Hyperledger Fabric** network, built a proof of concept, and analyzed it against defined threats and requirements.",
    ],
    papers: ["access-control-compsac"],
  },
];

// ------------------------------------------------------------
// Publications, newest first. One with a `status` is listed as under review.
// ------------------------------------------------------------

export const PUBLICATIONS_INTRO = "View my {{Google Scholar}} profile.";

export const PUBLICATIONS = [
  {
    id: "anchors-iotj",
    year: 2026,
    title: "Agentic Spatial Anchor Governance in Multi-User Mixed Reality",
    authors: "Jubayer Hossain, Chenyu Wang",
    venue: "IEEE Internet of Things Journal",
    status: "under review",
  },
  {
    id: "anchors-icccn",
    year: 2026,
    title:
      "Blockchain-Based Spatial Registry and Management in Multi-User Mixed Reality",
    authors: "Jubayer Hossain, M. Rasel Mahmud, Honghui Xu, Chenyu Wang",
    venue: "IEEE ICCCN 2026, Honolulu, pp. 1–9",
    xplore: "https://ieeexplore.ieee.org/document/11662632",
  },
  {
    id: "access-control-compsac",
    year: 2025,
    title: "Decentralized Access Control using Hyperledger Fabric",
    authors:
      "Jubayer Hossain, Mehedi Hasan Nabil, Farhan Labib Jahin, Md Yeasin Ali, Hossain Shahriar, Md Sadek Ferdous",
    venue:
      "IEEE COMPSAC 2025, Security, Privacy & Trust in Computing track, pp. 1154–1163",
    pdf: "/publications/Decentralized_Access_Control_using_Hyperledger_Fabric.pdf",
    xplore: "https://ieeexplore.ieee.org/document/11126662",
  },
];

// ------------------------------------------------------------
// CV page
// ------------------------------------------------------------

export const CV = [
  {
    heading: "Education",
    items: [
      {
        when: "2025 – now",
        what: "Ph.D. in Computer Science",
        where: "Kennesaw State University",
        text: "Advised by {{Dr. Chenyu Wang}}.",
      },
      {
        when: "2021 – 2024",
        what: "B.Sc. in Computer Science",
        where: "BRAC University",
        text: "Thesis on {{decentralized access control|#access-control}}, advised by {{Dr. Md Sadek Ferdous}}.",
      },
    ],
  },
  {
    heading: "Research experience",
    items: [
      {
        when: "Aug 2025 – now",
        what: "Graduate Research Assistant",
        where: "Kennesaw State University",
        text: "3D scene understanding, and {{spatial anchors for multi-user mixed reality|#anchor-registry}}.",
      },
      {
        when: "Jan – Jul 2025",
        what: "Research Assistant",
        where: "BRAC University",
        text: "Studied self-sovereign identity management in metaverse environments, and mentored three undergraduate thesis teams.",
      },
    ],
  },
  {
    heading: "Academic service",
    items: [
      {
        when: "2027",
        what: "Conference reviewer",
        where:
          "ACM Conference on Trustworthy and Responsible AI and Computing Systems (ACM TRUST)",
      },
      {
        when: "2026",
        what: "Journal reviewer",
        where: "SN Computer Science, Springer Nature",
      },
    ],
  },
  {
    heading: "Awards",
    items: [
      {
        when: "Fall 2025",
        what: "College of Computing and Software Engineering 4.0 Club",
        where: "Kennesaw State University",
      },
      {
        when: "2022",
        what: "Scholarship Based on Academic Results",
        where: "BRAC University",
      },
      {
        when: "2020",
        what: "Talentpool Scholarship in Higher Secondary Education",
        where: "Government of Bangladesh",
      },
    ],
  },
  {
    heading: "Leadership",
    items: [
      {
        when: "2024",
        what: "Technical Lead",
        where: "BRAC University Club Fair",
      },
      {
        when: "2023",
        what: "Director of Information Technology",
        where: "BRAC University Adventure Club",
      },
    ],
  },
  {
    heading: "Tools",
    items: [
      { when: "Languages", text: "Python, C#, JavaScript, SQL" },
      { when: "Libraries", text: "OpenCV, NumPy, FastAPI, Django" },
      {
        when: "Spatial",
        text: "Unity, OpenXR, Meta XR SDK, AR Foundation",
      },
      { when: "Other", text: "Git, Docker, Hyperledger Fabric, LaTeX" },
    ],
  },
];

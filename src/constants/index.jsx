import { BatteryCharging, BotMessageSquare, Fingerprint, GlobeLock, PlugZap, ShieldHalf } from "lucide-react";
import user1 from "../assets/user1.jpg"
import user2 from "../assets/user2.jpg"
import user3 from "../assets/user3.jpg"
import user4 from "../assets/user4.jpg"
import user5 from "../assets/user5.jpg"
import user6 from "../assets/user6.jpg"

export const navItems = [
    { label: "Features", href: "#"},
    { label: "Workflow", href: "#"},
    { label: "Pricing", href: "#"},
    { label: "Testimonials", href: "#"},

];

export const features = [
    {
        icon: <BotMessageSquare/>,
        text: "Drag-and-Drop Interface",
        description:
        `Easily design and arragnge your VR environments with a user-friendly
        drag-and-drop interface.`,
    },
    {
        icon: <Fingerprint/>,
        text: "Multi-Platform Compatibility",
        description: `Build VR applicatiions that run seamlessly across multiple platforms,
        including mobile, desktop, and Vr headsets.`,   
    },
    {
        icon: <ShieldHalf/>,
        text: "Built-in Templates",
        description: `Jumpstart your VR projects with a variety of built-in templates for 
        `
    },
    {
        icon: <PlugZap/>,
        text: "Real-Time Preview",
        description: `Preview your Vr application in real-time as you make changes, allowing for
        quick iterations and adjustments.`,
    },
    
    {
        icon: <BatteryCharging/>,
        text: "Collaboration Tools",
        description: `Work together with your team in real-time
        on VR project,, enablig seamless collaboration and idea sharing.`,
    },
    {
        icon: <GlobeLock/>,
        text: "Analytics Dashboard",
        description: `Gain valuable insights into user interactions and behavior within your VR
        applications with an integrates analytics dashboard.`,
    }
]
export const checklistItems = [
    {
        title: "Code merge mad easy",
        description: `Track the performance of our VR apps and gain insights into user behavior.`,
    },
    {
        title: "Review code without worry",
        description: `Track the performance of our VR apps and gain insights into user behavior.`,
    },
    {
        title: "AI Assistance to reduce time",
        description: `Track the performance of our VR apps and gain insights into user behavior.`,
    },
    {
        title: "Share work in minutes",
        description: `Track the performance of our VR apps and gain insights into user behavior.`,
    },
    
];

export const pricingOptions = [
    {
        title: "Free",
        price: "$0",
        features: [
            "Private board sharing",
            "5 GB Storage",
            "Web Analytics",
            "Private Mode",
        ],
    },
    {
        title: "Pro",
        price: "$10",
        features: [
            "Private board sharing",
            "10 GB Storage",
            "Web Analytics (Advanced)",
            "Private Mode",
        ]
    },
    {
        title: "Enterprise",
        price: "$200",
        features: [
            "Private board sharing",
            "Unlimited Storage",
            "High Performance Network",
            "Private Mode",
        ]
    }
]

export const testimonials = [
    {
        user: "John Doe",
        company: "Stellar Solutions",
        image: user1,
        text: "I am extremely satisfied wiht the services provided. The Team was responsive, proffessional, and deliveres results beyond my expectations.",
    },
    {
        user: "Jane Smith",
        company: "Blue Horizon Technology",
        image: user2,
        text: `I couldn't be happier with the outcome of our project. The team's 
        creativity and problem-solving skills were instrumental in bringing our vision to life.`,

    },
    {
        user: "David Johnson",
        company: "Quantum Innovations",
        image: user3,
        text: `I am extremely astonished by their attention to detail and innovative solutions helped us achieve our goals 
        faster than we thought possible. We are grateful for their expertise!.`,

    },
    {
        user: "Tessa Magbanau",
        company: "Quantum Innovations",
        image: user4,
        text: `Their attention to detail and innovative solutions helped us achieve our goals 
        faster than we thought possible!`,

    },
    {
        user: "Emily Davis",
        company: "Synergy Systems",
        image: user5,
        text: `I am amazed by the level of professionalism and dedication shown by the
        team. They were able to exceed our expectations and delivcer outsatndin g results.`

    },
    {
        user: "Michael Wilson",
        company: "Visionary Creations",
        image: user6,
        text: `The team went above and beyond to ensure our project was a success.
        Their expertise and dedication are unmatched. I look forward to working wiht them 
        again in the future.`

    },
    
]
export const resourcesLinks = [
    { href: "#", text: "Getting started" },
    { href: "#", text: "Documentation" },
    { href: "#", text: "Tutorials" },
    { href: "#", text: "API Reference" },
    { href: "#", text: "Community Forums" },

]

export const platformLinks = [
    { href: "#", text: "Features" },
    { href: "#", text: "Supported Devices" },
    { href: "#", text: "System Requirements" },
    { href: "#", text: "Downloads" },
    { href: "#", text: "Release Notes" },
]

export const communityLinks = [
    { href: "#", text: "Events" },
    { href: "#", text: "Meetups" },
    { href: "#", text: "Conferences" },
    { href: "#", text: "Hackathons" },
    { href: "#", text: "Jobs" },
]

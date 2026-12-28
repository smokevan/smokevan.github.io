import React, { useRef, useState } from "react";
import mock09 from '../assets/images/mock09.png';
import mock10 from '../assets/images/mock10.png';
import mock06 from '../assets/images/mock06.png';
import sram_icon from '../assets/images/sram_array.png';
import teradyne from '../assets/images/teradyne.png';
import csl from '../assets/images/csl_logo.png';
import vga from '../assets/images/vga.png';
import '../assets/styles/Project.scss';

type EntryData = {
    title: string;
    role?: string;
    date: string;
    description: string;
    image?: string; // an empty box is shown until there is one
    href: string;
};

// Latest start date first.
const experiences: EntryData[] = [
    {
        title: 'Computer Systems Lab: Batten Research Group',
        role: 'Undergraduate Researcher', 
        date: 'August 2026 – Present',
        description: 'Software-hardware codesign, VLSI methodologies, robotics, and more. Authorship on ISCA 2027 paper submission.', // TODO
        image: csl,
        href: '#/docs/Batten_Research',
    },
    {
        title: 'Quantum Computing Association',
        role: 'Hardware Lead',
        date: 'July 2026 – Present',
        description: 'Designing FPGA accelerated hardware and software systems to support the decoding of Quantum Error Correction codes, beginning with the surface code and moving towards more novel hardware decoding.',
        image: mock06,
        href: '#/docs/QEC_hardware',
    },
    {
        title: 'Teradyne',
        role: 'FPGA Intern',
        date: 'May 2026 – August 2026',
        description: 'Worked on design, verification, and lab validation of high-speed FPGA based hardware for data sequencing, processing, and capture in RF and DCVI automated testing systems.',
        image: teradyne,
        href: '#/docs/Teradyne',
    },
    {
        title: 'Cornell Custom Silicon Systems',
        role: 'Physical Design Lead',
        date: 'October 2024 – Present',
        description: 'Taping out chips as an undergraduate, working on physical design tooling for efficient, customizable flows.',
        image: mock10,
        href: '#/docs/c2s2',
    },
];

// Newest first.
const projects: EntryData[] = [
    {
        title: 'Jane Street Protocol Emulation and Hardware Debugging ASIC',
        date: 'January 2027',
        description: 'Protocol emulation and hardware debugging ASIC competition submission.', // TODO
        href: '#/docs/Protocol_ASIC',
    },
    {
        title: 'RF I/Q Synthesizer & Modulator for Ion Trap Systems',
        date: 'December 2026',
        description: '3.2GHz charge pump PLL I/Q synthesizer through Gilbert cell VGAs, LC load summing, and PA to drive external antenna for Calcium +43 ion trap qubit systems, in GPDK045. ', // TODO
        image: vga,
        href: '#/docs/IQ_Modulator',
    },
    {
        title: 'Jane Street ASIC Reverse Engineering',
        date: 'August 2026',
        description: 'Participated in the reverse engineering challenge posed by Jane Street\'s hardware team, solving the puzzle (and getting some merch in return). ', // TODO
        href: '#/docs/ASIC_Reverse_Engineering',
    },
    {
        title: 'C++ ML Library w/ Arena Memory Allocator',
        date: 'July 2026',
        description: 'Implemented a micrograd style ML library in C++ along with arena memory allocation, successfully training an MNIST digit classification model.', // TODO
        href: '#/docs/ML_Library',
    },
    {
        title: '1kB SRAM array in GPDK045',
        date: 'April 2026',
        description: 'An implementation of a 1kB SRAM array in GPDK045 using Cadence Virtuoso for schematic, layout, and simulation. Included design of 6T bitcell, driver circuits, sense amplifier, and testbenches with correct timing to evaluate read/write performance.',
        image: sram_icon,
        href: '#/docs/SRAM_array',
    },
    {
        title: 'Multi-core TinyRiscV2 Processor System',
        date: 'December 2025',
        description: 'Designed multi-core system with pipelined TRV2 processor in SVerilog from scratch, with a 1-cycle read/write hit cache, NoC with round robin arbitration and least distance routing, branch prediction, and more.',
        image: mock09,
        href: '#/docs/TRV2_processor',
    },
];

const Entry: React.FC<EntryData> = ({ title, role, date, description, image, href }) => (
    <li className="entry">
        <a href={href} tabIndex={-1} aria-hidden="true">
            {image ? <img src={image} alt="" /> : <div className="entry-placeholder" />}
        </a>
        <div>
            <div className="entry-heading">
                <h3><a href={href}>{title}</a></h3>
                <span className="entry-date">{date}</span>
            </div>
            {role && <p className="entry-role">{role}</p>}
            <p>{description}</p>
        </div>
    </li>
);

const MAX_COLLAPSED = 4;

const Section: React.FC<{ id: string; heading: string; entries: EntryData[] }> = ({ id, heading, entries }) => {
    const [expanded, setExpanded] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    const toggle = () => {
        // When collapsing from far down a long list, go back to the top of the section.
        if (expanded && sectionRef.current && sectionRef.current.getBoundingClientRect().top < 0) {
            sectionRef.current.scrollIntoView();
        }
        setExpanded(!expanded);
    };

    return (
        <section className="entries" id={id} ref={sectionRef}>
            <h2>{heading}</h2>
            <ul id={`${id}-list`}>
                {(expanded ? entries : entries.slice(0, MAX_COLLAPSED)).map((entry) => (
                    <Entry key={entry.href} {...entry} />
                ))}
            </ul>
            {entries.length > MAX_COLLAPSED && (
                <button
                    type="button"
                    className="entries-toggle"
                    aria-expanded={expanded}
                    aria-controls={`${id}-list`}
                    onClick={toggle}
                >
                    {expanded ? 'click me to view less' : 'click me to view more'}
                    <span aria-hidden="true">{expanded ? ' ↑' : ' ↓'}</span>
                </button>
            )}
        </section>
    );
};

function Project() {
    return (
        <>
            <Section id="projects" heading="projects/blog" entries={projects} />
            <Section id="experiences" heading="experiences" entries={experiences} />
        </>
    );
}

export default Project;

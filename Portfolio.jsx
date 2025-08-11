import React, { useState } from "react";
import { motion } from "framer-motion";

// Portfolio component (same as created in canvas)
export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const projects = [
    {
      id: 1,
      title: "AXI–UART Bridge IP",
      summary: "AXI to UART bridge with configurable baud rate, control/status registers and interrupt support.",
      tags: ["Verilog", "AXI", "UART"],
      github: "https://github.com/dhadhireddy-gnaneshwar/AXI_UART_.git",
      details:
        "Designed an AXI to UART Bridge IP, supported configurable data bits / stop bits and verified via loopback tests.",
    },
    {
      id: 2,
      title: "ASIC SPI Controller with APB Interface",
      summary: "APB-compatible SPI slave controller with CPOL/CPHA configurability and custom clocking.",
      tags: ["Verilog", "SPI", "APB"],
      github: "https://github.com/dhadhireddy-gnaneshwar/APB_SPI.git",
      details:
        "Custom SPI slave controller integrated with APB for FPGA/ASIC flows. Included clock generator modules and full-duplex support.",
    },
    {
      id: 3,
      title: "AXI Stream Interface with Configurable Modes",
      summary: "AXI-stream master/slave with three operating modes and minimal resource footprint.",
      tags: ["AXI-Stream", "Verilog", "FPGA"],
      github: "https://github.com/dhadhireddy-gnaneshwar/AXI_STREAM.git",
      details:
        "Implemented multiple modes (normal, byte-reversed, constant-add) and verified using SystemVerilog testbenches.",
    },
    {
      id: 4,
      title: "UVM-Based Verification of SPI Controller",
      summary: "Complete UVM verification environment with agents, sequences and scoreboard.",
      tags: ["UVM", "SV", "Verification"],
      github: "https://github.com/dhadhireddy-gnaneshwar/SPI_CONTROLLER_UVM.git",
      details:
        "Built reusable UVM components, randomized sequences and achieved 100% functional coverage for the SPI controller.",
    },
  ];

  const tags = ["All", "Verilog", "UVM", "AXI-Stream", "AXI", "APB", "SPI", "UART"];

  const filtered = projects.filter((p) => filter === "All" || p.tags.includes(filter));

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">DG</div>
          <div>
            <h1 className="text-xl font-semibold">D. Gnaneshwar</h1>
            <p className="text-sm text-gray-500">RTL Design & Verification Engineer</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#projects" className="hover:text-indigo-600">Projects</a>
          <a href="#experience" className="hover:text-indigo-600">Experience</a>
          <a href="#skills" className="hover:text-indigo-600">Skills</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
          <a
            href="mailto:gnaneshwardhadhireddy@gmail.com"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm shadow"
          >
            Email Me
          </a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        <section className="grid md:grid-cols-2 gap-8 items-center mt-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-3xl font-bold">Hello — I'm D. Gnaneshwar</h2>
            <p className="mt-4 text-gray-700">Entry-level VLSI engineer focused on RTL design, verification (UVM), and FPGA/ASIC flows. Experienced with Verilog, SystemVerilog, AXI/APB protocols, and STA analysis.</p>

            <div className="mt-6 flex gap-3">
              <a href="https://github.com/dhadhireddy-gnaneshwar/" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md text-sm hover:bg-gray-100">GitHub</a>
              <a href="https://www.linkedin.com/in/dhadhireddy-gnaneshwar-787919264/" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md text-sm hover:bg-gray-100">LinkedIn</a>
              <a href="/resume.pdf" download className="px-4 py-2 bg-gray-900 text-white rounded-md text-sm">Download Resume</a>
            </div>
          </motion.div>

          <motion.div className="bg-white rounded-2xl p-6 shadow-md" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="font-semibold">Snapshot</h3>
            <ul className="mt-4 text-sm space-y-2 text-gray-700">
              <li><strong>Location:</strong> Kurnool, India</li>
              <li><strong>Education:</strong> B.E. — Electronics & Communication (CGPA 8.02)</li>
              <li><strong>Tools:</strong> Xilinx Vivado, Synopsys VCS, Design Compiler</li>
              <li><strong>Languages:</strong> Verilog, SystemVerilog, Python, TCL</li>
            </ul>
          </motion.div>
        </section>

        <section id="skills" className="mt-12">
          <h3 className="text-2xl font-semibold">Core Skills</h3>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "RTL Coding",
              "UVM Verification",
              "STA / Timing Analysis",
              "FPGA Implementation",
              "Protocol Design (AXI/APB)",
              "SystemVerilog Assertions",
              "TCL Scripting",
              "Python Automation",
            ].map((s) => (
              <div key={s} className="bg-white p-4 rounded-lg shadow-sm text-sm">{s}</div>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-12">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">Selected Projects</h3>
            <div className="flex gap-2 items-center">
              <label className="text-sm text-gray-600">Filter:</label>
              <div className="flex gap-2 overflow-x-auto">
                {tags.map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className={`px-3 py-1 rounded-full text-sm ${filter === t ? "bg-indigo-600 text-white" : "bg-white border"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <motion.article key={p.id} whileHover={{ translateY: -6 }} className="bg-white p-5 rounded-xl shadow cursor-pointer" onClick={() => setSelected(p)}>
                <h4 className="font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm text-gray-600">{p.summary}</p>
                <div className="mt-4 flex gap-2 flex-wrap">
                  {p.tags.map((tg) => (
                    <span key={tg} className="text-xs px-2 py-1 border rounded">{tg}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <a href={p.github} target="_blank" rel="noreferrer" className="text-sm underline">View Code</a>
                  <button onClick={(e) => { e.stopPropagation(); setSelected(p); }} className="ml-auto text-sm px-3 py-1 border rounded">Details</button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="mt-12">
          <h3 className="text-2xl font-semibold">Experience</h3>
          <div className="mt-4 space-y-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">SoC Design Intern — Nanochip Solution</h4>
                  <p className="text-sm text-gray-600">Dec 2024 – Present | J.P. Nagar, Bengaluru</p>
                </div>
                <div className="text-sm text-gray-500">Internship</div>
              </div>
              <ul className="mt-3 text-sm text-gray-700 list-disc list-inside">
                <li>Implemented an AXI-to-UART in Verilog with configurable control, baud generation and interrupt register.</li>
                <li>Synthesized and performed STA across PVT corners; created scripts for UART loopback testing.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-12 bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Get in touch</h3>
          <p className="mt-2 text-sm text-gray-600">Prefer email? Use the button or send a message below — messages open your mail client.</p>

          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm"><strong>Email:</strong> gnaneshwardhadhireddy@gmail.com</p>
              <p className="text-sm mt-2"><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/dhadhireddy-gnaneshwar-787919264/" target="_blank" rel="noreferrer" className="underline">View profile</a></p>
              <p className="text-sm mt-2"><strong>Phone:</strong> +91 7569555607</p>
            </div>

            <form
              action={`mailto:gnaneshwardhadhireddy@gmail.com`}
              method="GET"
              className="space-y-3"
            >
              <input name="subject" placeholder="Subject" className="w-full p-3 border rounded" />
              <textarea name="body" placeholder="Your message" rows={4} className="w-full p-3 border rounded" />
              <div className="flex gap-3">
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Send Email</button>
                <a href="/resume.pdf" download className="px-4 py-2 border rounded">Download Resume</a>
              </div>
            </form>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-500">© {new Date().getFullYear()} D. Gnaneshwar — RTL Design & Verification Engineer</footer>
      </main>

      {/* Modal for project details */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6" onClick={() => setSelected(null)}>
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-white rounded-xl p-6 max-w-2xl w-full shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-xl font-semibold">{selected.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{selected.summary}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-500">Close</button>
            </div>
            <p className="mt-4 text-sm text-gray-700">{selected.details}</p>
            <div className="mt-4 flex gap-3">
              <a href={selected.github} target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">View Code</a>
              <a href="mailto:gnaneshwardhadhireddy@gmail.com" className="px-4 py-2 bg-indigo-600 text-white rounded">Contact</a>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

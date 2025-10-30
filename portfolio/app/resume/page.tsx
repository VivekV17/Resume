export default function ResumePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-2">Resume</h1>
          <p className="text-lg text-muted-foreground">
            Computer Science Student | Web Developer | Competitive Programmer
          </p>
        </div>

        {/* Education Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">Education</h2>
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Bachelor of Engineering (B.E.)</h3>
                  <p className="text-primary font-medium">Computer Science & Engineering</p>
                </div>
                <span className="text-sm text-muted-foreground bg-secondary/20 px-3 py-1 rounded">2021 - 2025</span>
              </div>
              <p className="text-muted-foreground mb-2">Bapuji Institute of Engineering & Technology, Davangere</p>
              <p className="text-foreground">
                CGPA: <span className="font-semibold text-primary">7.40/10</span>
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Pre-University (PU)</h3>
                  <p className="text-primary font-medium">Science Stream</p>
                </div>
                <span className="text-sm text-muted-foreground bg-secondary/20 px-3 py-1 rounded">
                  Aug 2021 - May 2023
                </span>
              </div>
              <p className="text-muted-foreground mb-2">
                EXCEL PU College, Guruvayanakere, Dakshina Kannada, Karnataka
              </p>
              <p className="text-foreground">
                Percentage: <span className="font-semibold text-primary">85.16%</span>
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Secondary Education (Class X)</h3>
                  <p className="text-primary font-medium">ICSE Board</p>
                </div>
                <span className="text-sm text-muted-foreground bg-secondary/20 px-3 py-1 rounded">
                  June 2020 - July 2021
                </span>
              </div>
              <p className="text-muted-foreground mb-2">NRS Konandur, Shivamoga</p>
              <p className="text-foreground">
                Percentage: <span className="font-semibold text-primary">80.08%</span>
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">Skills</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                {["C++", "Python", "JavaScript", "TypeScript", "Java"].map((skill) => (
                  <span key={skill} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Web Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {["React", "Next.js", "Tailwind CSS", "Node.js", "Express"].map((skill) => (
                  <span key={skill} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {["Git", "GitHub", "VS Code", "Linux", "Docker"].map((skill) => (
                  <span key={skill} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Databases</h3>
              <div className="flex flex-wrap gap-2">
                {["PostgreSQL", "MongoDB", "Firebase", "Supabase"].map((skill) => (
                  <span key={skill} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">Experience</h2>
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Web Development Intern</h3>
                  <p className="text-primary font-medium">Tech Startup XYZ</p>
                </div>
                <span className="text-sm text-muted-foreground bg-secondary/20 px-3 py-1 rounded">
                  Jun 2024 - Aug 2024
                </span>
              </div>
              <ul className="text-muted-foreground space-y-2 ml-4">
                <li>• Developed responsive web applications using React and Next.js</li>
                <li>• Collaborated with design team to implement UI/UX improvements</li>
                <li>• Optimized website performance and improved SEO metrics</li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Open Source Contributor</h3>
                  <p className="text-primary font-medium">Various GitHub Projects</p>
                </div>
                <span className="text-sm text-muted-foreground bg-secondary/20 px-3 py-1 rounded">2023 - Present</span>
              </div>
              <ul className="text-muted-foreground space-y-2 ml-4">
                <li>• Contributed bug fixes and features to open-source projects</li>
                <li>• Maintained code quality and followed best practices</li>
                <li>• Engaged with community through code reviews and discussions</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">Certifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Web Development Bootcamp", issuer: "Udemy" },
              { title: "JavaScript Mastery", issuer: "Coursera" },
              { title: "React Advanced Patterns", issuer: "Frontend Masters" },
              { title: "Competitive Programming", issuer: "CodeChef" },
            ].map((cert, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-1">{cert.title}</h3>
                <p className="text-muted-foreground">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

import Image from "next/image"

export default function BiodataPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12 flex justify-center">
          <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-xl border-4 border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10 p-2">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image src="/profile-photo.jpg" alt="Profile Photo" fill className="object-cover" priority />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-2">Vivek V</h1>
          <p className="text-lg text-muted-foreground">Personal Information & Background</p>
        </div>

        {/* Personal Information */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">
            Personal Information
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-1">Full Name</p>
              <p className="text-xl font-semibold text-foreground">Vivek V</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-1">Date of Birth</p>
              <p className="text-xl font-semibold text-foreground">17/02/2005</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-1">Email</p>
              <p className="text-xl font-semibold text-foreground">vivek@gmail.com</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-1">Phone</p>
              <p className="text-xl font-semibold text-foreground">+91 9535897034</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-1">Location</p>
              <p className="text-xl font-semibold text-foreground">Davangere, Karnataka, India</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-1">Nationality</p>
              <p className="text-xl font-semibold text-foreground">Indian</p>
            </div>
          </div>
        </section>

        {/* About Me */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">About Me</h2>
          <div className="bg-card border border-border rounded-lg p-8 space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate Computer Science student at Bapuji Institute of Engineering & Technology, currently in
              my final year of Bachelor of Engineering. With a strong foundation in programming and web development, I
              am committed to building innovative solutions that make a positive impact.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey in technology has been driven by curiosity and a desire to continuously learn. I have hands-on
              experience with modern web technologies and a keen interest in competitive programming. I believe in
              writing clean, maintainable code and following best practices in software development.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond coding, I am an avid cricket enthusiast, enjoy exploring new places, and love engaging with
              open-source communities. I am always eager to take on new challenges and collaborate with talented
              individuals to create meaningful projects.
            </p>
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">Achievements</h2>
          <div className="space-y-4">
            {[
              "Maintained a CGPA of 7.40/10 throughout the engineering course",
              "Active contributor to open-source projects on GitHub",
              "Participated in multiple hackathons and coding competitions",
              "Completed several online certifications in web development and programming",
              "Developed multiple full-stack web applications",
              "Recognized for excellent problem-solving skills in competitive programming",
            ].map((achievement, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-4 flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <p className="text-foreground text-lg">{achievement}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">Languages</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {["English", "Kannada", "Hindi", "Tamil", "Telugu"].map((lang, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground">{lang}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Interests */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b-2 border-primary">Interests</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Cricket", description: "Passionate about playing and watching cricket" },
              { title: "Web Development", description: "Building modern, responsive web applications" },
              { title: "Competitive Programming", description: "Solving algorithmic challenges" },
              { title: "Open Source", description: "Contributing to community-driven projects" },
              { title: "Travel", description: "Exploring new places and cultures" },
              { title: "Movies & Series", description: "Enjoying quality entertainment and storytelling" },
            ].map((interest, idx) => (
              <div key={idx} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-2">{interest.title}</h3>
                <p className="text-muted-foreground">{interest.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

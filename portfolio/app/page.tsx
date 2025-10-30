import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Section */}
          <div className="space-y-6">
            <div>
              <p className="text-lg text-primary font-semibold mb-2">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-2">Vivek V</h1>
              <h2 className="text-4xl md:text-5xl font-bold text-primary">Computer Science Student</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Passionate about web development, competitive programming, and open-source contributions. Currently
              pursuing my Bachelor of Engineering at Bapuji Institute of Engineering & Technology.
            </p>

            <div className="flex gap-4 pt-4">
              <Link
                href="/resume"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                View Resume
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Right Section - Profile Photo & Stats */}
          <div className="space-y-8">
            <div className="flex justify-center">
              <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-primary/20 hover:shadow-3xl transition-shadow bg-gradient-to-br from-primary/10 to-secondary/10 p-2">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image src="/profile-photo.jpg" alt="Profile Photo" fill className="object-cover" priority />
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">7.40</div>
                <p className="text-muted-foreground">CGPA</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">4+</div>
                <p className="text-muted-foreground">Years Learning</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">5</div>
                <p className="text-muted-foreground">Interests</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">∞</div>
                <p className="text-muted-foreground">Passion</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interests Section */}
        <div className="mt-20 pt-20 border-t border-border">
          <h3 className="text-3xl font-bold mb-8 text-foreground">Interests & Hobbies</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Cricket", desc: "Passionate sports enthusiast" },
              { title: "Web Series & Movies", desc: "Entertainment and storytelling" },
              { title: "Exploring Places", desc: "Travel and adventure" },
              { title: "Open Source", desc: "Contributing to community" },
              { title: "Competitive Programming", desc: "Problem-solving challenges" },
              { title: "Web Development", desc: "Building amazing projects" },
            ].map((interest, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors"
              >
                <h4 className="text-xl font-semibold text-foreground mb-2">{interest.title}</h4>
                <p className="text-muted-foreground">{interest.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

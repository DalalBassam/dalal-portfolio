<template>
  <section id="home" class="flex items-center pt-20 pb-16 relative overflow-hidden">
    <!-- Animated background -->
    <div class="absolute inset-0 pointer-events-none">
      <div
        class="absolute top-20 right-0 w-96 h-96 rounded-full border border-accent-green/10 animate-spin-slow"
      ></div>
      <div
        class="absolute top-32 right-10 w-64 h-64 rounded-full border border-accent-green/20"
      ></div>
      <div
        class="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent-green/5 blur-3xl"
      ></div>
      <div
        class="absolute top-40 right-1/4 w-2 h-2 rounded-full bg-accent-green animate-pulse"
      ></div>
      <div
        class="absolute top-60 right-1/3 w-1 h-1 rounded-full bg-accent-blue animate-pulse delay-300"
      ></div>
      <div
        class="absolute bottom-40 left-1/4 w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse delay-700"
      ></div>
    </div>

    <div
      class="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
    >
      <!-- Left Content -->
      <div class="space-y-6 animate-slide-up">
        <p class="text-gray-400 font-mono text-sm tracking-wider">Hello, I'm</p>
        <h1
          class="font-syne font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight"
        >
          <span class="text-white">Dalal</span>
        </h1>
        <h2 class="text-white font-syne font-semibold text-xl md:text-2xl">
          Full Stack Developer
        </h2>
        <p class="text-gray-400 leading-relaxed max-w-md">
          I build scalable and modern web applications, specializing in
          <span class="text-accent-orange font-medium">Laravel</span>,
          <span class="text-accent-orange font-medium">Livewire</span>,
          <span class="text-accent-orange font-medium">Inertia JS</span>,
          <span class="text-accent-green font-medium">Vue JS</span> &
          <span class="text-accent-green font-medium">Nuxt JS</span>, with experience in
          <span class="text-accent-blue font-medium">React JS</span>,
          <span class="text-accent-blue font-medium">Next JS</span> &
          <span class="text-accent-blue font-medium">TypeScript</span>.
        </p>
        <!-- CTA Buttons -->
        <div class="flex flex-wrap gap-4 pt-2">
          <a
            href="#projects"
            class="flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-green text-dark-900 font-semibold hover:bg-accent-green/90 hover:shadow-lg hover:shadow-accent-green/20 transition-all duration-300"
          >
            View Projects
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#contact"
            class="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-gray-300 font-medium hover:border-accent-green/50 hover:text-accent-green transition-all duration-300"
          >
            Contact Me
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
          <a
            href="/Dalal-CV.pdf"
            download="Dalal-CV.pdf"
            class="flex items-center gap-2 px-4 py-2 rounded-lg border border-accent-green text-accent-green text-sm font-medium hover:bg-accent-green hover:text-dark-900 transition-all duration-300"
          >
            Download CV
          </a>
        </div>
        <!-- Social Links -->
        <div class="flex items-center gap-4 pt-2">
          <!-- GitHub -->
          <a
            href="https://github.com/DalalBassam"
            target="_blank"
            rel="noopener noreferrer"
            class="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all duration-300"
            aria-label="GitHub"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.087-.744.082-.729.082-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.42-1.305.763-1.605-2.665-.3-5.467-1.333-5.467-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23A11.5 11.5 0 0112 5.8c1.02.005 2.045.138 3.003.404 2.29-1.552 3.295-1.23 3.295-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.823 1.102.823 2.222v3.293c0 .322.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"
              />
            </svg>
          </a>

          <!-- LinkedIn -->
          <a
            href="https://www.linkedin.com/in/dalal-bassam-287048157/"
            target="_blank"
            rel="noopener noreferrer"
            class="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          </a>
        </div>
      </div>

      <!-- Right: Code Card + Avatar Placeholder Circle -->
      <div class="relative hidden md:flex items-center justify-center">
        <!-- Glowing circle (no avatar) -->
        <div class="relative w-64 h-64 md:w-80 md:h-80">
          <div
            class="absolute inset-0 rounded-full border-2 border-accent-green/30 animate-spin-slow"
          ></div>
          <div class="absolute inset-4 rounded-full border border-accent-green/20"></div>
          <div
            class="absolute inset-0 rounded-full bg-gradient-to-br from-accent-green/5 to-transparent flex items-center justify-center"
          >
            <!-- Code icon placeholder -->
            <div class="text-center space-y-2">
              <div class="text-accent-green font-mono text-4xl font-bold">&lt;/&gt;</div>
              <p class="text-accent-green/70 font-mono text-sm">Dalal.dev</p>
            </div>
          </div>
          <!-- Floating dots -->
          <div
            class="absolute top-2 right-8 w-3 h-3 rounded-full bg-accent-green animate-float"
          ></div>
          <div
            class="absolute bottom-8 left-4 w-2 h-2 rounded-full bg-accent-purple animate-float"
            style="animation-delay: 1s"
          ></div>
        </div>

        <!-- Code snippet card -->
        <div
          class="absolute -bottom-4 -left-4 md:-left-8 card-bg rounded-xl p-4 shadow-2xl w-56 md:w-64 animate-float font-mono text-xs"
        >
          <div class="flex items-center gap-1.5 mb-3">
            <div class="w-2.5 h-2.5 rounded-full bg-red-500"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-green-500"></div>
          </div>
          <div class="space-y-1 text-[11px]">
            <div class="text-accent-blue">&lt;template&gt;</div>
            <div class="pl-3 text-gray-300">
              &lt;div <span class="text-yellow-400">class</span>=<span
                class="text-accent-green"
                >"hero"</span
              >&gt;
            </div>
            <div class="pl-6 text-gray-300">
              &lt;h1&gt;<span class="text-white">Building the web</span>&lt;/h1&gt;
            </div>
            <div class="pl-6 text-gray-300">
              &lt;p&gt;<span class="text-white">with clean code</span>&lt;/p&gt;
            </div>
            <div class="pl-3 text-gray-300">&lt;/div&gt;</div>
            <div class="text-accent-blue">&lt;/template&gt;</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

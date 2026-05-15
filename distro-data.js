var distroData = {
  'cachyos': {
    name: 'CachyOS',
    basedOn: 'Arch Linux',
    origin: 'Austria',
    firstRelease: '2023',
    releaseModel: 'Rolling',
    packageManager: 'pacman',
    difficulty: 'intermediate',
    immutable: 'No',
    logo: '#1a9e8f',
    tags: ['intermediate', 'rolling', 'gaming', 'performance'],
    desktopEnvironments: ['KDE Plasma', 'GNOME', 'XFCE', 'Hyprland'],
    architectures: ['x86_64'],
    useCases: ['Gaming', 'Performance computing', 'Daily desktop'],
    description: `<p><strong>CachyOS</strong> is an Arch Linux-based distribution focused on delivering <strong>maximum performance</strong> out of the box. It ships with the <strong>BORE scheduler</strong> and a custom-compiled kernel optimized for modern hardware, ensuring snappy responsiveness whether you're gaming, compiling code, or multitasking across dozens of applications. The distro also provides <strong>x86-64-v3 and x86-64-v4 optimized repositories</strong>, meaning packages are compiled with advanced CPU instruction sets (AVX2, AVX-512) for users whose hardware supports them.</p>
<p>For gamers, CachyOS is a standout choice. It comes preconfigured with <strong>Steam, Wine, Proton, and gamemode</strong>, so most titles work right after installation without tedious tweaking. The distribution also includes <strong>CachyOS Hello</strong>, a welcome utility that makes post-install setup straightforward — letting you install additional drivers, apply system tweaks, and configure boot parameters through a friendly GUI rather than editing config files by hand.</p>
<p>Despite being relatively young (first released in 2023), CachyOS has quickly gained a loyal following among <strong>performance enthusiasts</strong> who want the power of Arch Linux without spending hours hand-tuning their system. With rolling updates, the AUR at your fingertips, and a helpful community, CachyOS strikes an excellent balance between raw speed and everyday usability.</p>`,
    website: 'https://cachyos.org',
    downloadUrl: 'https://cachyos.org/download'
  },

  'linux-mint': {
    name: 'Linux Mint',
    basedOn: 'Ubuntu',
    origin: 'Ireland',
    firstRelease: '2006',
    releaseModel: 'Fixed (LTS-based)',
    packageManager: 'apt',
    difficulty: 'beginner',
    immutable: 'No',
    logo: '#87cf3e',
    tags: ['beginner', 'fixed', 'desktop', 'user-friendly'],
    desktopEnvironments: ['Cinnamon', 'MATE', 'XFCE'],
    architectures: ['x86_64', 'x86'],
    useCases: ['Desktop', 'Beginners', 'Windows switchers'],
    description: `<p><strong>Linux Mint</strong> is widely regarded as the <strong>most user-friendly Linux distribution</strong> available today. Built on top of Ubuntu's LTS releases, it inherits rock-solid stability while adding its own polished desktop experience via <strong>Cinnamon</strong> — a traditional desktop environment that feels instantly familiar to anyone coming from Windows. The Start menu, taskbar, system tray, and file manager all work exactly how you'd expect, dramatically reducing the learning curve for newcomers.</p>
<p>Mint shines in its thoughtful tooling. The <strong>Software Manager</strong> makes discovering and installing applications a breeze with its curated ratings and reviews. <strong>Timeshift</strong> provides reliable system snapshots so you can roll back any problematic update with confidence. The <strong>Update Manager</strong> is one of the most transparent in the Linux world, clearly ranking updates by stability risk and letting you choose what to apply. Mint also ships with multimedia codecs and popular software pre-installed, so things "just work" from the first boot.</p>
<p>For <strong>Windows switchers</strong>, Linux Mint is consistently the top recommendation. It avoids controversial interface changes, respects conventional desktop metaphors, and focuses on being <strong>practical rather than flashy</strong>. With three desktop editions (Cinnamon, MATE, and XFCE) covering a range of hardware requirements, Mint ensures that everyone from owners of aging laptops to power users with modern workstations can find a comfortable fit.</p>`,
    website: 'https://linuxmint.com',
    downloadUrl: 'https://linuxmint.com/download.php'
  },

  'arch-linux': {
    name: 'Arch Linux',
    basedOn: 'Independent',
    origin: 'Canada',
    firstRelease: '2002',
    releaseModel: 'Rolling',
    packageManager: 'pacman',
    difficulty: 'advanced',
    immutable: 'No',
    logo: '#1793d1',
    tags: ['advanced', 'rolling', 'DIY', 'minimal'],
    desktopEnvironments: ["User's choice (any)"],
    architectures: ['x86_64'],
    useCases: ['Advanced users', 'Custom builds', 'Learning'],
    description: `<p><strong>Arch Linux</strong> follows the <strong>KISS (Keep It Simple, Stupid)</strong> philosophy — where "simple" means elegantly minimal rather than easy to use. The distribution provides a bare-metal base system and trusts you to build everything else from the ground up. There are no default desktop environments, no pre-selected applications, and no hand-holding wizards. You partition the disk, install the packages, configure the bootloader, and set up networking yourself. This DIY approach gives you <strong>complete control and deep understanding</strong> of every component running on your machine.</p>
<p>Arch's <strong>rolling release model</strong> means you install once and update forever — there are no version upgrades or reinstallations. The <strong>pacman</strong> package manager is blisteringly fast, and the <strong>Arch User Repository (AUR)</strong> is arguably the largest software repository in the Linux ecosystem, containing build scripts for virtually any application you can imagine. Combined with the legendary <strong>Arch Wiki</strong> — a resource so comprehensive that even users of other distributions rely on it — Arch provides an unparalleled ecosystem for those willing to invest the time.</p>
<p>Arch Linux is the distro for <strong>advanced users who want to truly understand their operating system</strong>. The installation process itself is educational, and the ongoing maintenance teaches you how Linux works under the hood. Many popular distributions (including Manjaro, EndeavourOS, and CachyOS) are built on top of Arch, a testament to the solid foundation it provides.</p>`,
    website: 'https://archlinux.org',
    downloadUrl: 'https://archlinux.org/download/'
  },

  'debian': {
    name: 'Debian',
    basedOn: 'Independent',
    origin: 'Worldwide',
    firstRelease: '1993',
    releaseModel: 'Fixed',
    packageManager: 'apt',
    difficulty: 'beginner',
    immutable: 'No',
    logo: '#a80030',
    tags: ['beginner', 'fixed', 'stable', 'server'],
    desktopEnvironments: ['GNOME', 'KDE Plasma', 'XFCE', 'LXDE', 'MATE'],
    architectures: ['x86_64', 'ARM', 'MIPS', 's390x', 'etc.'],
    useCases: ['Servers', 'Desktop', 'Embedded', 'Development'],
    description: `<p><strong>Debian</strong> is one of the <strong>oldest and most influential Linux distributions</strong>, first released in 1993 by Ian Murdock. Its name is a portmanteau of "Debra" (his partner) and "Ian," and the project has grown into a massive worldwide volunteer effort governed by the <strong>Debian Social Contract</strong> — a commitment to keeping the operating system 100% free and open. Debian's legendary stability comes from its rigorous testing pipeline: packages move through <strong>Unstable → Testing → Stable</strong>, meaning that by the time software reaches the stable release, it has been battle-tested for months or even years.</p>
<p>The <strong>APT package manager</strong>, originally developed for Debian, is now used by countless derivative distributions including Ubuntu and Linux Mint. Debian's <strong>repository is one of the largest in existence</strong>, containing over 59,000 packages spanning every conceivable category. The distribution also supports an extraordinary range of hardware architectures — from x86_64 servers to ARM embedded devices, MIPS routers, and IBM s390x mainframes — making it a truly universal operating system.</p>
<p>While Debian's stable releases may seem conservative, that conservatism is a feature, not a flaw. <strong>Millions of servers worldwide</strong> run Debian because administrators trust it to stay up for years without surprises. For desktop users who prefer newer software, Debian's <strong>Backports repository</strong> selectively provides updated versions of key packages. Whether you're deploying a cloud infrastructure, building an embedded appliance, or simply want a reliable desktop that won't break, Debian delivers <strong>rock-solid dependability</strong>.</p>`,
    website: 'https://debian.org',
    downloadUrl: 'https://debian.org/distrib/'
  },

  'fedora': {
    name: 'Fedora',
    basedOn: 'Independent (Red Hat sponsored)',
    origin: 'USA',
    firstRelease: '2003',
    releaseModel: 'Fixed (6-month cycle)',
    packageManager: 'dnf',
    difficulty: 'intermediate',
    immutable: 'No (Silverblue variant is)',
    logo: '#3c6eb4',
    tags: ['intermediate', 'fixed', 'developer', 'cutting-edge'],
    desktopEnvironments: ['GNOME', 'KDE Plasma', 'XFCE', 'LXQt', 'i3', 'Sway'],
    architectures: ['x86_64', 'ARM'],
    useCases: ['Development', 'Desktop', 'Server'],
    description: `<p><strong>Fedora</strong> is a <strong>cutting-edge distribution</strong> sponsored by Red Hat that serves as the upstream for Red Hat Enterprise Linux (RHEL). This means Fedora gets the latest software first — new versions of GNOME, the Linux kernel, compilers, and development tools land in Fedora well before they reach other distributions. If you want to live at the forefront of open-source innovation, Fedora is the place to be. The <strong>6-month release cycle</strong> keeps the system fresh while remaining more predictable than a rolling release.</p>
<p>Security is a core pillar of Fedora's identity. <strong>SELinux</strong> is enabled by default, providing mandatory access controls that significantly harden the system against exploits. Fedora was also an early adopter of <strong>Wayland</strong>, <strong>PipeWire</strong>, <strong>systemd</strong>, and <strong>firewalld</strong> — technologies that have since become Linux standards. For developers, Fedora offers a first-class experience with up-to-date runtimes for Python, Node.js, Rust, Go, and more, plus <strong>Toolbx</strong> for creating isolated development environments without polluting your host system.</p>
<p>Fedora also leads the <strong>immutable desktop</strong> movement with <strong>Fedora Silverblue</strong>, a variant that uses an ostree-based read-only root filesystem and container-based application delivery via Flatpak. This approach dramatically improves system reliability and makes rollbacks trivial. Whether you choose the traditional Workstation edition or the forward-looking Silverblue, Fedora is an excellent choice for <strong>developers and technology enthusiasts</strong> who want the latest and greatest without sacrificing reliability.</p>`,
    website: 'https://fedoraproject.org',
    downloadUrl: 'https://fedoraproject.org/'
  },

  'ubuntu': {
    name: 'Ubuntu',
    basedOn: 'Debian',
    origin: 'UK/Isle of Man',
    firstRelease: '2004',
    releaseModel: 'Fixed (LTS every 2 years)',
    packageManager: 'apt',
    difficulty: 'beginner',
    immutable: 'No',
    logo: '#e95420',
    tags: ['beginner', 'fixed', 'desktop', 'cloud'],
    desktopEnvironments: ['GNOME', 'KDE (Kubuntu)', 'XFCE (Xubuntu)', 'LXQt (Lubuntu)', 'MATE', 'Budgie'],
    architectures: ['x86_64', 'ARM'],
    useCases: ['Desktop', 'Server', 'Cloud', 'IoT'],
    description: `<p><strong>Ubuntu</strong> is the <strong>most popular desktop Linux distribution</strong> in the world, developed by Canonical since 2004. Its name comes from the Southern African philosophy meaning "humanity towards others," and the project lives up to that ideal by making Linux accessible to everyone. Ubuntu's <strong>LTS (Long Term Support) releases</strong>, published every two years, receive five years of security and maintenance updates — providing a stable, well-supported platform for both personal and enterprise use. The combination of ease of use, massive community, and professional support makes Ubuntu the default choice for millions of users.</p>
<p>Canonical has expanded Ubuntu far beyond the desktop. It dominates the <strong>cloud and server market</strong>, powering the majority of public cloud workloads and serving as the reference OS for many container platforms. <strong>Snap packages</strong> provide containerized, auto-updating applications that work across Linux distributions. While the Snap format has its critics, it solves real problems around dependency management, security sandboxing, and update reliability. Ubuntu also offers specialized editions for <strong>IoT devices, robotics, and edge computing</strong>, making it one of the most versatile distributions available.</p>
<p>What truly sets Ubuntu apart is its <strong>community and documentation</strong>. Virtually any problem you encounter has already been solved and documented in Ubuntu forums, Ask Ubuntu, or countless tutorials across the web. The official <strong>Ubuntu Software Center</strong> and extensive Flatpak/Snap support mean you're never far from the application you need. For beginners, businesses, and cloud engineers alike, Ubuntu remains the <strong>safest and most well-supported</strong> choice in the Linux ecosystem.</p>`,
    website: 'https://ubuntu.com',
    downloadUrl: 'https://ubuntu.com/download'
  },

  'pop-os': {
    name: 'Pop!_OS',
    basedOn: 'Ubuntu',
    origin: 'USA',
    firstRelease: '2017',
    releaseModel: 'Fixed (LTS-based)',
    packageManager: 'apt',
    difficulty: 'beginner',
    immutable: 'No',
    logo: '#48b9c7',
    tags: ['beginner', 'fixed', 'creative', 'gaming'],
    desktopEnvironments: ['COSMIC (custom)'],
    architectures: ['x86_64'],
    useCases: ['Creative professionals', 'Gaming', 'Developers', 'STEM'],
    description: `<p><strong>Pop!_OS</strong> is developed by <strong>System76</strong>, a company known for building Linux-powered laptops and desktops. Because the same team designs both the hardware and the operating system, Pop!_OS delivers an <strong>exceptionally polished out-of-the-box experience</strong> on System76 machines — and works beautifully on other hardware too. The distribution is based on Ubuntu LTS releases, inheriting their stability, but adds significant customizations that make it feel like an entirely different (and often better) operating system.</p>
<p>The centerpiece of Pop!_OS is <strong>COSMIC</strong>, a custom desktop environment being built from scratch in Rust. The current COSMIC desktop introduces an innovative <strong>tiling window manager</strong> that lets you organize your workspace efficiently without needing to learn i3 or Sway. Window stacking, launching, and switching are all keyboard-driven and intuitive. Pop!_OS also provides <strong>separate NVIDIA and AMD/Intel ISO images</strong>, meaning proprietary NVIDIA drivers install automatically — no command-line fiddling required. This alone makes it one of the <strong>best distros for NVIDIA laptop users</strong> and gamers.</p>
<p>For <strong>creative professionals and developers</strong>, Pop!_OS includes thoughtful features like workspace management for multi-monitor setups, a convenient system for managing GPU compute workloads, and tight integration with development tools. The Pop!_Shop application store curates both Flatpak and Debian packages. With System76's backing, regular updates, and a passionate community, Pop!_OS is an outstanding choice for anyone who wants a <strong>beautiful, productive, and hassle-free</strong> Linux experience — especially creators, gamers, and STEM professionals.</p>`,
    website: 'https://pop.system76.com',
    downloadUrl: 'https://pop.system76.com/'
  }
};

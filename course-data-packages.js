var packagesCourse = {
  id: 'packages',
  title: 'Packages',
  subtitle: 'Learn to install, update, and remove software using Linux package managers across different distributions.',
  icon: '📦',
  difficulty: 'beginner',
  estimatedTime: '35 min',
  lessons: [
    {
      title: 'Package Managers Overview',
      content: `
<p>A <strong>package manager</strong> is a collection of software tools that automate the process of installing, upgrading, configuring, and removing computer programs in a consistent manner. Package managers are one of the defining features of Linux distributions and are responsible for making software management far more convenient than manually compiling and installing programs from source code.</p>

<p>Before package managers existed, installing software on Linux meant downloading source code, resolving dependencies by hand, compiling the program, and then carefully placing files in the correct directories. This process was error-prone, time-consuming, and difficult to reverse. Package managers solve these problems by bundling software into <strong>packages</strong> — archived files that contain not only the compiled binaries but also <strong>metadata</strong> (version, description, maintainer), <strong>configuration files</strong>, <strong>installation scripts</strong>, and a list of <strong>dependencies</strong> required for the software to function.</p>

<p><strong>Dependency resolution</strong> is one of the most critical features of a package manager. Most Linux software depends on shared libraries and other programs. For example, a web browser might depend on a rendering engine, a cryptographic library, and a UI toolkit. A high-level package manager automatically identifies and downloads all required dependencies before installing the requested package, ensuring the software will work correctly. Without this feature, users would need to manually track down and install each dependency — a process sometimes called "dependency hell."</p>

<p>Linux package managers fall into two major families. The <strong>Debian family</strong> uses the <code>.deb</code> package format with <strong>dpkg</strong> as its low-level tool and <strong>apt</strong> (Advanced Package Tool) as its high-level front-end. This family includes Debian, Ubuntu, Linux Mint, and many derivatives. The <strong>Red Hat family</strong> uses the <code>.rpm</code> package format with <strong>rpm</strong> as its low-level tool and <strong>yum</strong> or <strong>dnf</strong> as the high-level front-end. This family includes RHEL, Fedora, CentOS, AlmaLinux, and Rocky Linux.</p>

<p>Beyond these two dominant families, other distributions have their own package managers. <strong>pacman</strong> is the package manager for Arch Linux and its derivatives, known for its speed and simplicity. <strong>zypper</strong> is the package manager for openSUSE, built on top of the RPM format but with its own high-level interface. <strong>Portage</strong> is Gentoo's package manager, which is unique because it compiles software from source code according to user-specified build options. Understanding which family your distribution uses is essential for effective software management.</p>

<p>It is important to understand the distinction between <strong>low-level</strong> and <strong>high-level</strong> package managers. Low-level tools like <code>dpkg</code> and <code>rpm</code> handle the mechanics of installing, removing, and querying individual packages, but they do <em>not</em> resolve dependencies automatically. High-level tools like <code>apt</code>, <code>dnf</code>, and <code>zypper</code> sit on top of the low-level tools and add dependency resolution, repository management, and more user-friendly interfaces. In everyday use, you will almost always interact with the high-level tools.</p>

<p><strong>Repositories</strong> are centralized servers that store packages and their metadata. Your distribution's package manager connects to these repositories to search for, download, and install software. Repositories are typically categorized by their support level and licensing — for example, main (officially supported), universe (community-maintained), and third-party repositories. <strong>Package signing</strong> and <strong>verification</strong> ensure that packages have not been tampered with. Each repository signs its packages with a GPG key, and the package manager verifies this signature before installation, protecting you from malicious or corrupted packages.</p>

<div class="code-block"><pre><code># Check which package manager your system uses
# Debian/Ubuntu systems:
apt --version

# RHEL/Fedora systems:
dnf --version

# Arch Linux:
pacman --version

# openSUSE:
zypper --version</code></pre></div>

<div class="code-block"><pre><code># Common high-level vs low-level package managers
# Debian family:
#   Low-level:  dpkg
#   High-level: apt, apt-get, aptitude

# Red Hat family:
#   Low-level:  rpm
#   High-level: yum (older), dnf (modern)</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> If you are unsure which package manager your system uses, check the file <code>/etc/os-release</code>. It contains information about your distribution, which determines which package manager family you should use. You can also try running <code>which apt</code> or <code>which dnf</code> to see which is available.</div>

<div class="important"><strong>⚠️ Important:</strong> Never mix package managers from different families on the same system. Using <code>dpkg</code> on an RPM-based system (or vice versa) will not work. Even within the same family, avoid mixing high-level and low-level tools for the same operation — for example, installing a package with <code>dpkg -i</code> bypasses <code>apt</code>'s dependency resolution and can leave your system in a broken state.</div>
`
    },
    {
      title: 'dpkg',
      content: `
<p><strong>dpkg</strong> is the low-level package manager for Debian-based Linux distributions. It is the foundational tool that handles the installation, removal, and inspection of individual <code>.deb</code> packages. The <code>.deb</code> package format is an ar archive containing two tar archives: one for the control information (metadata, scripts, checksums) and one for the actual installable files (binaries, configurations, documentation). While dpkg is powerful for direct package manipulation, it does <em>not</em> automatically resolve dependencies — that is the job of higher-level tools like <code>apt</code>.</p>

<p>When you install a package with dpkg, it extracts the files to their target locations, runs any pre-installation or post-installation scripts included in the package, and records the package state in its database at <code>/var/lib/dpkg/</code>. If a dependency is missing, dpkg will report the error but will not attempt to download or install the missing dependency. This is why dpkg is typically used directly only for specific scenarios, such as installing a locally downloaded <code>.deb</code> file, while <code>apt</code> is preferred for everyday package management.</p>

<p>The most common dpkg commands include installing a package with <code>dpkg -i</code>, removing a package with <code>dpkg -r</code> (which leaves configuration files), and purging a package with <code>dpkg -P</code> (which removes everything including configuration files). You can list all installed packages with <code>dpkg -l</code>, inspect package information with <code>dpkg -I</code>, view the contents of a package with <code>dpkg -c</code>, search for which package owns a file with <code>dpkg -S</code>, and verify package integrity with <code>dpkg -V</code>.</p>

<p>Examining <code>.deb</code> files before installation is a good practice, especially when downloading packages from untrusted sources. You can use <code>dpkg -I package.deb</code> to view the control information (package name, version, dependencies, description) and <code>dpkg -c package.deb</code> to see exactly which files will be installed and where. This gives you full visibility into what the package will do to your system before you commit to installing it.</p>

<p>Beyond basic install and remove operations, dpkg offers several advanced features. <code>dpkg-reconfigure</code> lets you re-run the configuration wizard for an already-installed package — useful if you need to change settings that were configured during initial installation. <code>dpkg-statoverride</code> allows you to change the ownership or permissions of files installed by a package, which can be useful for security hardening. When packages are in a broken or half-configured state, <code>dpkg --configure -a</code> can attempt to complete the configuration of all pending packages.</p>

<div class="code-block"><pre><code># Install a .deb package
dpkg -i package.deb

# Remove a package (keep config files)
dpkg -r packagename

# Purge a package (remove everything including config files)
dpkg -P packagename

# List all installed packages
dpkg -l | less

# Show info about a .deb file
dpkg -I package.deb

# List contents of a .deb file
dpkg -c package.deb

# Find which package owns a file
dpkg -S /usr/bin/vim

# Verify installed package integrity
dpkg -V vim</code></pre></div>

<div class="code-block"><pre><code># Examine a .deb file before installing
$ dpkg -I curl_7.88.1-10_amd64.deb
 new Debian package, version 2.0.
 size 412156 bytes: control archive=1528 bytes.
     838 bytes,    18 lines      control
    2303 bytes,    31 lines      md5sums
 Package: curl
 Version: 7.88.1-10
 Architecture: amd64
 Maintainer: Debian Curl Team
 Depends: libcurl4 (= 7.88.1-10)
 Description: command line tool for transferring data with URL syntax

# List files that will be installed
$ dpkg -c curl_7.88.1-10_amd64.deb
drwxr-xr-x root/root         0 2023-08-01 12:00 ./
drwxr-xr-x root/root         0 2023-08-01 12:00 ./usr/
drwxr-xr-x root/root         0 2023-08-01 12:00 ./usr/bin/
-rwxr-xr-x root/root    287840 2023-08-01 12:00 ./usr/bin/curl</code></pre></div>

<div class="code-block"><pre><code># Reconfigure an installed package
dpkg-reconfigure locales

# Fix broken package configurations
dpkg --configure -a

# Search for which package owns a specific file
$ dpkg -S /usr/bin/htop
htop: /usr/bin/htop

# Change file permissions with statoverride
dpkg-statoverride --update --add root adm 4750 /usr/bin/someprogram</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> If you install a <code>.deb</code> file with <code>dpkg -i</code> and it fails due to missing dependencies, run <code>apt install -f</code> afterward. This tells apt to fix the broken dependencies that dpkg reported, completing the installation properly.</div>

<div class="important"><strong>⚠️ Important:</strong> Because dpkg does not resolve dependencies, installing packages with <code>dpkg -i</code> can leave your system in a broken state if required dependencies are not already installed. Always prefer <code>apt install ./package.deb</code> for local .deb files — apt will automatically resolve and fetch any missing dependencies while still installing the local file.</div>
`
    },
    {
      title: 'apt',
      content: `
<p><strong>apt</strong> (Advanced Package Tool) is the high-level package manager used on Debian-based distributions including Debian, Ubuntu, and Linux Mint. Unlike the low-level <code>dpkg</code>, apt automatically resolves and installs dependencies, manages package repositories, and provides a user-friendly interface for searching, installing, updating, and removing software. The <code>apt</code> command was introduced as a simplified, more user-friendly interface that combines the most commonly used features of <code>apt-get</code> and <code>apt-cache</code> into a single tool.</p>

<p>There are three related tools that often cause confusion: <code>apt</code>, <code>apt-get</code>, and <code>aptitude</code>. <strong>apt-get</strong> is the original high-level front-end for dpkg, designed primarily for scripting and automation — it provides stable, predictable output and exit codes. <strong>apt</strong> is the newer, more user-friendly command intended for interactive use, with progress bars, colorized output, and a simpler interface. <strong>aptitude</strong> is an alternative high-level front-end with a full terminal-based interactive interface. For everyday interactive use, <code>apt</code> is the recommended tool. For scripts, <code>apt-get</code> is preferred because its output format is stable across versions.</p>

<p>The essential apt commands are straightforward. <code>apt update</code> refreshes the local package index from all configured repositories — this does <em>not</em> install anything but ensures apt knows about the latest available packages. <code>apt upgrade</code> installs available upgrades for all installed packages without removing any packages. <code>apt full-upgrade</code> performs upgrades but may also remove or install additional packages to resolve complex dependency changes. <code>apt install</code> installs one or more packages along with their dependencies, and <code>apt remove</code> uninstalls packages while leaving configuration files. <code>apt purge</code> removes packages along with their configuration files.</p>

<p>Over time, packages that were installed as dependencies but are no longer needed accumulate on your system. The <code>apt autoremove</code> command cleans up these orphaned dependencies, freeing disk space and keeping your system tidy. The <code>apt search</code> command searches the package index for keywords in package names and descriptions, while <code>apt show</code> displays detailed information about a specific package including its version, dependencies, maintainer, and description. <code>apt list</code> can list packages by various criteria — for example, <code>apt list --upgradable</code> shows which installed packages have newer versions available.</p>

<p>apt's package sources are configured in <code>/etc/apt/sources.list</code> and individual files under <code>/etc/apt/sources.list.d/</code>. Each source line specifies the repository type (deb for binary packages, deb-src for source packages), the repository URL, the distribution codename, and the component names (main, universe, restricted, multiverse). Adding third-party repositories is done with <code>add-apt-repository</code>, which also handles importing the necessary GPG keys. <strong>PPAs</strong> (Personal Package Archives) are Ubuntu-specific third-party repositories hosted on Launchpad that allow developers to distribute packages outside the official repositories.</p>

<p>apt maintains a local cache of downloaded package files in <code>/var/cache/apt/archives/</code>. Over time, this cache can consume significant disk space. The <code>apt clean</code> command removes all cached package files, while <code>apt autoclean</code> removes only cache files for packages that are no longer available for download. You can also <strong>hold</strong> packages to prevent them from being upgraded — useful when a new version of a critical package introduces breaking changes. Use <code>apt-mark hold packagename</code> to hold a package and <code>apt-mark unhold packagename</code> to release it.</p>

<div class="code-block"><pre><code># Update the package index
sudo apt update

# Upgrade all installed packages
sudo apt upgrade

# Full upgrade (may add/remove packages)
sudo apt full-upgrade

# Install a package
sudo apt install nginx

# Install multiple packages at once
sudo apt install nginx postgresql redis-server

# Remove a package (keeps config files)
sudo apt remove nginx

# Purge a package (removes config files too)
sudo apt purge nginx

# Clean up unused dependencies
sudo apt autoremove

# Search for a package
apt search web server

# Show package details
apt show nginx

# List upgradable packages
apt list --upgradable</code></pre></div>

<div class="code-block"><pre><code># Example sources.list entry
# Type  URL                              Codename  Components
deb    http://archive.ubuntu.com/ubuntu  jammy     main restricted universe multiverse
deb    http://archive.ubuntu.com/ubuntu  jammy-updates  main restricted
deb    http://security.ubuntu.com/ubuntu jammy-security main restricted

# Add a PPA (Personal Package Archive)
sudo add-apt-repository ppa:ondrej/php
sudo apt update

# Remove a PPA
sudo add-apt-repository --remove ppa:ondrej/php</code></pre></div>

<div class="code-block"><pre><code># Hold a package to prevent upgrades
sudo apt-mark hold nginx
nginx set on hold.

# Check which packages are on hold
apt-mark showhold

# Unhold a package
sudo apt-mark unhold nginx

# Clean the package cache
sudo apt clean
sudo apt autoclean

# Install a local .deb file with dependency resolution
sudo apt install ./downloaded-package.deb</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Always run <code>sudo apt update</code> before installing or upgrading packages. The local package index can become stale, meaning apt might try to download package versions that no longer exist on the mirror servers, resulting in 404 errors. Running update first ensures apt knows the current state of all repositories.</div>

<div class="important"><strong>⚠️ Important:</strong> Be cautious when adding third-party repositories and PPAs. They can introduce package conflicts, overwrite system packages with incompatible versions, and pose security risks since they are not reviewed by your distribution's security team. Always verify the source and trustworthiness of any third-party repository before adding it to your system.</div>
`
    },
    {
      title: 'rpm',
      content: `
<p><strong>rpm</strong> (Red Hat Package Manager, originally RPM Package Manager) is the low-level package manager for RPM-based Linux distributions including Red Hat Enterprise Linux, Fedora, CentOS, AlmaLinux, Rocky Linux, and openSUSE. The <code>.rpm</code> package format is a binary archive containing the software files, metadata (name, version, release, architecture, dependencies), installation and uninstallation scripts, and file checksums for verification. Like dpkg, rpm handles the mechanics of individual package operations but does <em>not</em> automatically resolve dependencies.</p>

<p>When you install an RPM package, rpm extracts the files to their target locations, runs any pre-install or post-install scripts, and records the package metadata in the RPM database located at <code>/var/lib/rpm/</code>. This database tracks every installed package, including the files it owns, its dependencies, and its installation state. If a required dependency is not present, rpm will report the error and abort the installation — it will not attempt to find or install the missing dependencies on its own.</p>

<p>The most common rpm operations use a combination of mode flags and qualifiers. To install a new package, use <code>rpm -ivh package.rpm</code>, where <code>-i</code> means install, <code>-v</code> enables verbose output, and <code>-h</code> prints hash progress indicators. To upgrade an existing package or install it if not present, use <code>rpm -Uvh package.rpm</code> (U for upgrade). To remove a package, use <code>rpm -e packagename</code> (e for erase). These three operations cover the most common rpm tasks.</p>

<p>Querying the rpm database is one of rpm's strengths, offering a rich set of query options. <code>rpm -q packagename</code> shows whether a package is installed and its version. <code>rpm -qi packagename</code> displays detailed information including the description, vendor, build date, and size. <code>rpm -ql packagename</code> lists all files installed by the package. <code>rpm -qf /path/to/file</code> identifies which installed package owns a particular file. <code>rpm -qa</code> lists all installed packages on the system, which is useful for auditing or inventory purposes.</p>

<p>rpm's <strong>verify</strong> mode (<code>rpm -V</code>) compares the installed files against the metadata stored in the rpm database. This detects files that have been modified, had their permissions changed, or had their ownership altered since installation. The output uses a character code system: <code>S</code> for file size changes, <code>M</code> for mode (permissions) changes, <code>5</code> for MD5 checksum differences, <code>T</code> for modification time changes, and so on. A dot (<code>.</code>) means that attribute passes verification. This is an invaluable tool for security auditing and system integrity checking.</p>

<p>Sometimes the rpm database itself can become corrupted, especially after a system crash or interrupted installation. Symptoms include rpm commands hanging or returning errors about database corruption. To rebuild the database, use <code>rpm --rebuilddb</code>, which reconstructs the database from the package metadata. Before rebuilding, you may need to remove stale lock files from <code>/var/lib/rpm/</code> (files ending in <code>.lock</code> or <code>__db.*</code>).</p>

<div class="code-block"><pre><code># Install an RPM package
rpm -ivh package.rpm

# Upgrade or install an RPM package
rpm -Uvh package.rpm

# Remove (erase) a package
rpm -e packagename

# Query if a package is installed
rpm -q nginx

# Show detailed package info
rpm -qi nginx

# List all files installed by a package
rpm -ql nginx

# Find which package owns a file
rpm -qf /usr/sbin/nginx

# List all installed packages
rpm -qa | less

# Verify a package (check for modifications)
rpm -V nginx</code></pre></div>

<div class="code-block"><pre><code># Installing a package and seeing dependency errors
$ rpm -ivh nginx-1.24.0-1.el9.x86_64.rpm
error: Failed dependencies:
        nginx-filesystem is needed by nginx-1:1.24.0-1.el9.x86_64
        libcrypto.so.3(64bit) is needed by nginx-1:1.24.0-1.el9.x86_64

# Verify all installed packages (security audit)
rpm -Va

# Example verify output
$ rpm -V bash
S.5....T.  /etc/profile.d/bash-completion.sh
# S = size changed, 5 = MD5 sum changed, T = mtime changed

# Rebuild a corrupted RPM database
rpm --rebuilddb</code></pre></div>

<div class="code-block"><pre><code># Query packages by various criteria
# Show packages that depend on a specific package
rpm -q --whatrequires openssl

# Show the changelog of an installed package
rpm -q --changelog nginx | head -30

# Show the scripts embedded in a package
rpm -q --scripts nginx

# Examine an uninstalled .rpm file
rpm -qip package.rpm   # info
rpm -qlp package.rpm   # list files

# Verify a specific file
rpm -Vf /etc/passwd</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use <code>rpm -qip package.rpm</code> and <code>rpm -qlp package.rpm</code> to examine an RPM file before installing it. The <code>-p</code> flag tells rpm to query the file directly rather than the database, allowing you to inspect packages you have downloaded but not yet installed.</div>

<div class="important"><strong>⚠️ Important:</strong> Because rpm does not resolve dependencies, you should rarely use <code>rpm -i</code> or <code>rpm -U</code> directly for package installation. Instead, use <code>dnf install</code> or <code>yum install</code> which will automatically resolve and install all required dependencies. Reserve direct rpm usage for examining packages, verifying installations, and querying the database.</div>
`
    },
    {
      title: 'yum and dnf',
      content: `
<p><strong>yum</strong> (Yellowdog Updater Modified) is the high-level package manager that was the standard for RPM-based distributions such as CentOS, RHEL (versions 5–7), and Fedora (through version 21). It sits on top of the low-level <code>rpm</code> tool and adds automatic dependency resolution, repository management, and a more user-friendly interface. <strong>dnf</strong> (Dandified YUM) is yum's successor, introduced in Fedora 18 and becoming the default in Fedora 22 and RHEL 8. DNF was created to address yum's performance issues, memory usage problems, and architectural limitations while maintaining a largely compatible command set.</p>

<p>Both yum and dnf follow the same basic workflow: they connect to configured repositories, download package metadata, resolve dependencies, and then use rpm to perform the actual installation. When you run <code>dnf install nginx</code>, dnf queries its repositories for the nginx package, identifies all dependencies (both direct and transitive), builds a dependency tree, downloads all required packages, and then passes them to rpm for installation in the correct order. This process eliminates the "dependency hell" that would occur with rpm alone.</p>

<p>The core commands for yum and dnf are nearly identical. <code>install</code> installs one or more packages with all dependencies. <code>remove</code> uninstalls packages along with any dependencies that are no longer needed. <code>update</code> or <code>upgrade</code> applies available updates to installed packages — if no package name is specified, all packages are updated. <code>search</code> searches package names and summaries for keywords. <code>info</code> displays detailed information about a package. <code>list</code> shows packages in various states — available, installed, or recent. <code>clean</code> removes cached data, and <code>makecache</code> downloads and caches repository metadata.</p>

<p>One powerful feature is <strong>group management</strong>. Packages in RPM-based distributions are organized into groups — collections of related packages that serve a common purpose. For example, the "Development Tools" group includes gcc, make, autoconf, and other build tools. <code>grouplist</code> shows all available groups, and <code>groupinstall</code> installs all packages in a group at once. This is much more convenient than manually installing each package individually. DNF also supports <strong>modules</strong> — a feature that allows multiple versions of a software stack to be available simultaneously, which is particularly useful for development environments.</p>

<p>Repositories are configured in <code>/etc/yum.repos.d/</code> using <code>.repo</code> files. Each file can define one or more repositories with a unique ID, a name, a baseurl or mirrorlist, whether the repository is enabled, and the path to the GPG key for verification. You can temporarily enable or disable repositories during a command using flags like <code>--enablerepo=epel</code> or <code>--disablerepo=updates</code>. <strong>yum history</strong> (or <code>dnf history</code>) is another valuable feature that records every transaction — you can review past operations, undo a specific transaction, or rollback the system to a previous state.</p>

<p>DNF brings several improvements over yum. It uses <strong>libsolv</strong> as its dependency resolver, which is significantly faster and uses less memory than yum's resolver. DNF also supports <strong>modular content</strong> (application streams in RHEL 8+), has better documentation, and offers a robust plugin API. The command syntax is nearly identical to yum, so most users can switch seamlessly. In fact, on many modern systems, the <code>yum</code> command is simply a symbolic link to <code>dnf</code> for backward compatibility.</p>

<div class="code-block"><pre><code># Install a package with dnf
sudo dnf install nginx

# Install multiple packages
sudo dnf install nginx postgresql-server redis

# Remove a package and its dependencies
sudo dnf remove nginx

# Update all packages
sudo dnf update
# or
sudo dnf upgrade

# Update a specific package
sudo dnf update openssl

# Search for a package
dnf search web server

# Show package information
dnf info nginx

# List installed packages
dnf list installed

# List available updates
dnf list updates

# Clean cached data
sudo dnf clean all

# Download and cache repository metadata
sudo dnf makecache</code></pre></div>

<div class="code-block"><pre><code># Package group management
dnf grouplist                        # List all groups
sudo dnf groupinstall "Development Tools"  # Install a group
sudo dnf groupremove "Development Tools"   # Remove a group
dnf groupinfo "Development Tools"    # Show packages in a group

# Example .repo file: /etc/yum.repos.d/example.repo
[baseos]
name=CentOS Stream $releasever - BaseOS
baseurl=http://mirror.centos.org/centos/$releasever-stream/BaseOS/$basearch/os/
gpgcheck=1
enabled=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-centosofficial

[appstream]
name=CentOS Stream $releasever - AppStream
baseurl=http://mirror.centos.org/centos/$releasever-stream/AppStream/$basearch/os/
gpgcheck=1
enabled=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-centosofficial</code></pre></div>

<div class="code-block"><pre><code># Enable or disable repositories temporarily
sudo dnf install --enablerepo=epel htop
sudo dnf update --disablerepo=updates

# View transaction history
dnf history
dnf history info 5         # Details of transaction #5
sudo dnf history undo 5    # Undo transaction #5

# DNF modules (RHEL 8+ / Fedora)
dnf module list
dnf module info nginx
sudo dnf module enable nginx:1.24
sudo dnf module install nginx:1.24

# Check what package provides a command or file
dnf provides /usr/bin/htop
dnf provides *bin/curl</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use <code>dnf provides /path/to/file</code> to find which package provides a specific file. This is incredibly useful when you encounter a "command not found" error and need to know which package to install. For example, <code>dnf provides *bin/semanage</code> will tell you that the <code>policycoreutils-python-utils</code> package provides the semanage command.</div>

<div class="important"><strong>⚠️ Important:</strong> On RHEL 8 and later, <code>yum</code> is a compatibility wrapper around <code>dnf</code>. While basic commands work the same way, yum-specific plugins and some advanced features may not work with dnf. Always prefer using the <code>dnf</code> command directly on modern systems to avoid potential compatibility issues.</div>
`
    },
    {
      title: 'Package Repositories',
      content: `
<p><strong>Package repositories</strong> are centralized servers that store software packages and their metadata, serving as the primary source from which package managers download and install software. Without repositories, users would need to manually locate, download, and verify every piece of software — a process that would be impractical on a system with thousands of packages. Repositories make software distribution scalable, secure, and reliable by providing a structured, signed, and indexed collection of packages that package managers can query and access automatically.</p>

<p>Distributions organize their repositories into categories that reflect the level of support, licensing, and quality assurance. In <strong>Ubuntu</strong>, the four main categories are: <strong>main</strong> (officially supported, free software), <strong>universe</strong> (community-maintained, free software), <strong>restricted</strong> (officially supported, proprietary drivers and firmware), and <strong>multiverse</strong> (software with licensing restrictions). In <strong>RHEL-based distributions</strong>, the equivalent categories are <strong>BaseOS</strong> (core operating system packages), <strong>AppStream</strong> (additional applications and runtime languages), and <strong>EPEL</strong> (Extra Packages for Enterprise Linux — a community-maintained repository providing additional packages not included in the base distribution).</p>

<p>Third-party repositories extend the software available beyond what the distribution officially provides. Examples include RPM Fusion (multimedia codecs and proprietary software for Fedora/RHEL), the Wine HQ repository, and various vendor-specific repositories like Docker's official repo or Google's Chrome repository. Adding third-party repositories requires care — they can introduce package conflicts, overwrite system packages, or pose security risks. Always verify the authenticity and reputation of a third-party repository before adding it to your system.</p>

<p><strong>GPG key verification</strong> is the primary security mechanism for repositories. Every repository signs its packages and metadata with a GPG (GNU Privacy Guard) key. Before a package manager installs software from a repository, it verifies the signature against the trusted GPG keys stored on your system. If the signature is invalid or the key is unknown, the package manager will refuse to install the package. This protects against man-in-the-middle attacks and ensures the packages have not been tampered with during transit. You import repository GPG keys using tools like <code>apt-key</code> (deprecated, now use <code>/etc/apt/trusted.gpg.d/</code>) on Debian systems or by specifying the <code>gpgkey</code> directive in <code>.repo</code> files on RPM systems.</p>

<p><strong>Repository metadata</strong> includes package lists, dependency information, file listings, and checksums. Package managers download this metadata during an update operation (<code>apt update</code> or <code>dnf makecache</code>) and cache it locally for fast queries. <strong>Mirror servers</strong> are geographically distributed copies of the main repository that reduce load on central servers and improve download speeds for users around the world. Most distributions automatically select the fastest mirror, but you can manually configure your preferred mirror in the repository configuration.</p>

<p>For organizations that need to manage many systems or operate in air-gapped environments, <strong>local repositories</strong> are essential. Tools like <code>apt-mirror</code> for Debian systems and <code>createrepo</code> for RPM systems allow you to create and maintain a local mirror of upstream repositories. You can also create custom repositories for internally developed software. <strong>Package pinning and priorities</strong> give you fine-grained control over which repository a package is installed from when the same package exists in multiple repositories. On Debian, this is configured through <code>/etc/apt/preferences</code> and <code>/etc/apt/preferences.d/</code>, assigning priority values that determine which version of a package is preferred.</p>

<div class="code-block"><pre><code># Ubuntu repository categories in sources.list
deb http://archive.ubuntu.com/ubuntu jammy main          # Officially supported
deb http://archive.ubuntu.com/ubuntu jammy universe      # Community maintained
deb http://archive.ubuntu.com/ubuntu jammy restricted    # Proprietary drivers
deb http://archive.ubuntu.com/ubuntu jammy multiverse    # License-restricted

# RHEL repository categories in a .repo file
[baseos]
name=RHEL $releasever - BaseOS
baseurl=https://cdn.redhat.com/content/dist/rhel9/$releasever/$basearch/baseos/os

[appstream]
name=RHEL $releasever - AppStream
baseurl=https://cdn.redhat.com/content/dist/rhel9/$releasever/$basearch/appstream/os

# EPEL (Extra Packages for Enterprise Linux)
sudo dnf install epel-release</code></pre></div>

<div class="code-block"><pre><code># Add a third-party repository (Debian/Ubuntu)
# Method 1: Using add-apt-repository
sudo add-apt-repository ppa:ondrej/php
sudo apt update

# Method 2: Manual .list file
echo "deb [signed-by=/usr/share/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu jammy stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list

# Import a GPG key for a repository
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | \
  sudo gpg --dearmor -o /usr/share/keyrings/docker.gpg

# Add a third-party repository (RHEL/Fedora)
sudo dnf config-manager --add-repo=https://download.docker.com/linux/centos/docker-ce.repo
sudo dnf makecache</code></pre></div>

<div class="code-block"><pre><code># Create a local Debian repository mirror with apt-mirror
sudo apt install apt-mirror
# Edit /etc/apt-mirror.list to select repositories
sudo apt-mirror

# Create a custom RPM repository with createrepo
sudo dnf install createrepo
mkdir -p /var/www/html/custom-repo/Packages
cp *.rpm /var/www/html/custom-repo/Packages/
createrepo /var/www/html/custom-repo/

# APT pinning: /etc/apt/preferences.d/pinning
# Pin nginx to a specific repository
Package: nginx
Pin: origin ppa.launchpad.net
Pin-Priority: 900

# Check apt priorities
apt-cache policy nginx</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> When adding third-party repositories, always use the distribution-specific <code>.list</code> or <code>.repo</code> files in <code>/etc/apt/sources.list.d/</code> or <code>/etc/yum.repos.d/</code> rather than modifying the main configuration files. This keeps your repository configuration organized and makes it easy to disable or remove a specific repository without affecting others.</div>

<div class="important"><strong>⚠️ Important:</strong> The <code>apt-key add</code> command is deprecated and will be removed in future versions of apt. The modern approach is to place GPG keys in <code>/etc/apt/trusted.gpg.d/</code> as binary keyring files (using <code>gpg --dearmor</code>) and reference them with the <code>signed-by</code> option in your <code>.list</code> files. This provides better key-to-repository association and improved security.</div>
`
    },
    {
      title: 'Compiling from Source',
      content: `
<p>While package managers handle the vast majority of software installation on Linux, there are times when you need to <strong>compile software from source code</strong>. Common reasons include: the software is not available in any repository, you need a specific version or patch that has not been packaged, you require custom compile-time options that are not available in the pre-built package, or you are developing software and need to test your changes. Compiling from source gives you maximum control over how the software is built, but it also requires more effort and comes with the responsibility of managing the compiled software yourself.</p>

<p>The typical process for compiling software from source follows a well-established pattern. First, you <strong>download the source tarball</strong> — usually a compressed archive with a <code>.tar.gz</code> or <code>.tar.xz</code> extension. Next, you <strong>extract the archive</strong> using <code>tar xzf source.tar.gz</code>. Then, you navigate into the extracted directory and <strong>read the README and INSTALL files</strong> — these contain essential instructions specific to that piece of software. The standard build process then consists of three steps: <code>./configure</code> (detects system capabilities and generates a Makefile), <code>make</code> (compiles the software according to the Makefile), and <code>make install</code> (copies the compiled files to their target locations).</p>

<p>Before compiling, you need to install the <strong>build tools</strong>. On Debian/Ubuntu, install the <code>build-essential</code> meta-package which includes <code>gcc</code>, <code>g++</code>, <code>make</code>, and other essential tools. On RHEL/Fedora, install the "Development Tools" group. You will also need the <strong>development headers</strong> for any libraries the software depends on — these are typically found in packages with <code>-dev</code> or <code>-devel</code> suffixes. For example, if the software requires OpenSSL, you need both <code>openssl</code> (the runtime library) and <code>libssl-dev</code> or <code>openssl-devel</code> (the development headers and static libraries).</p>

<p>The <code>./configure</code> script is the most flexible step in the build process. It accepts numerous options that customize how the software will be built. The most important option is <code>--prefix</code>, which sets the installation directory. By default, most software installs to <code>/usr/local</code>, but you can change this — for example, <code>--prefix=/opt/software-1.0</code> installs everything under a dedicated directory, making it easier to manage and remove later. Other common options include <code>--enable-feature</code> to enable optional features, <code>--disable-feature</code> to exclude features, and <code>--with-library</code> to specify the path to a required library.</p>

<p>After <code>make install</code>, the compiled software is installed on your system — but your package manager has no knowledge of it. This creates a management challenge: how do you update, track, or remove this software? The <code>make uninstall</code> target can remove the software if the Makefile supports it, but this is not guaranteed. A better approach is to use <strong>checkinstall</strong>, which runs <code>make install</code> while monitoring what files are created and then packages them into a real <code>.deb</code> or <code>.rpm</code> package. This way, the compiled software is registered with your package manager and can be managed like any other package. Another approach is to use <strong>stow</strong>, which manages software installed in separate directories under <code>/usr/local/stow/</code> by creating symbolic links, making it easy to switch between versions or remove software cleanly.</p>

<div class="code-block"><pre><code># Install build tools
# Debian/Ubuntu:
sudo apt install build-essential

# RHEL/Fedora:
sudo dnf groupinstall "Development Tools"

# Download and extract source code
wget https://example.com/software-2.0.tar.gz
tar xzf software-2.0.tar.gz
cd software-2.0/

# Read the documentation
less README
less INSTALL</code></pre></div>

<div class="code-block"><pre><code># Standard build process
./configure
make
sudo make install

# Configure with custom options
./configure --prefix=/opt/software-2.0 \
            --enable-ssl \
            --with-openssl=/usr \
            --disable-debug

# Check available configure options
./configure --help | less

# After building, test before installing
make check        # Run test suite (if available)
make test         # Alternative test command

# Install to a staging directory first (for inspection)
make DESTDIR=/tmp/staging install
find /tmp/staging -type f   # See what would be installed</code></pre></div>

<div class="code-block"><pre><code># Use checkinstall to create a proper package
sudo apt install checkinstall    # Debian/Ubuntu
sudo dnf install checkinstall    # Fedora

# Instead of 'sudo make install', run:
sudo checkinstall

# checkinstall will ask for:
# - Package name
# - Version
# - Description
# Then it creates and installs a .deb or .rpm package

# Use stow for managing compiled software
sudo apt install stow

# Install software to a stow directory
./configure --prefix=/usr/local/stow/software-2.0
make
sudo make install

# Create symlinks with stow
cd /usr/local/stow
sudo stow software-2.0

# To remove the software later
cd /usr/local/stow
sudo stow -D software-2.0
sudo rm -rf /usr/local/stow/software-2.0</code></pre></div>

<div class="code-block"><pre><code># Practical example: compiling hello from source
# 1. Install build tools
sudo apt install build-essential

# 2. Download the GNU hello source
wget https://ftp.gnu.org/gnu/hello/hello-2.12.tar.gz

# 3. Extract the tarball
tar xzf hello-2.12.tar.gz
cd hello-2.12/

# 4. Read the documentation
head -50 README

# 5. Configure the build
./configure --prefix=/usr/local

# 6. Compile
make

# 7. Test
make check

# 8. Install (prefer checkinstall over make install)
sudo checkinstall

# 9. Verify the installation
hello --version
# Output: hello (GNU hello) 2.12

# 10. Remove later if needed (since we used checkinstall)
sudo dpkg -r hello</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Always use <code>--prefix</code> to install compiled software to a dedicated directory like <code>/opt/software-version</code> rather than the default <code>/usr/local</code>. This makes it trivial to remove the software later — just delete the directory. Combined with <code>stow</code>, this approach gives you the management convenience of a package manager while retaining the flexibility of compiling from source.</div>

<div class="important"><strong>⚠️ Important:</strong> Software compiled from source does not receive security updates through your package manager. You are responsible for monitoring the upstream project for security patches and recompiling when updates are available. For production systems, prefer distribution packages whenever possible — they receive timely security updates and have been tested for compatibility with your system. Reserve compiling from source for cases where no suitable package exists or you have specific requirements that cannot be met otherwise.</div>
`
    }
  ]
};

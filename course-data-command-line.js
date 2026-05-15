var commandLineCourse = {
  id: 'command-line',
  title: 'The Command Line',
  subtitle: 'Master the essential command-line tools every Linux user needs. Navigate files, manage directories, and run commands with confidence.',
  icon: '💻',
  difficulty: 'beginner',
  estimatedTime: '95 min',
  lessons: [
    {
      title: 'The Terminal',
      content: `
<p>The <strong>terminal</strong> is your primary interface for interacting with a Linux system. Despite the prevalence of graphical user interfaces, the terminal remains the most powerful and efficient way to control your computer. Understanding how it works is the first step on your Linux journey.</p>

<p>A terminal, in its original form, was a physical device — a screen and keyboard connected to a mainframe computer. Today, we use <strong>terminal emulators</strong>, which are software applications that simulate the behavior of those physical terminals. They provide a text-based window where you can type commands and see their output. Some of the most popular terminal emulators include <strong>GNOME Terminal</strong> (the default on Ubuntu and many GNOME-based distributions), <strong>Konsole</strong> (the default for the KDE Plasma desktop), <strong>xterm</strong> (the classic X11 terminal emulator), and <strong>Alacritty</strong> (a modern, GPU-accelerated terminal focused on performance).</p>

<p>To open a terminal on most Linux desktops, you can use the keyboard shortcut <strong>Ctrl+Alt+T</strong>, or search for "Terminal" in your application launcher. On Ubuntu, you can also right-click on the desktop and select "Open Terminal." Once open, you'll see a blinking cursor waiting for your input — that's the <strong>command line interface (CLI)</strong>.</p>

<p>It's important to understand the difference between a <strong>terminal</strong> and a <strong>shell</strong>. The terminal is the program that displays the window and renders text — it's the container. The shell is the program that actually interprets and executes your commands — it's the brain inside the container. When you type a command in the terminal, the terminal sends it to the shell, the shell processes it, and the terminal displays the result. The most common shell on Linux is <strong>bash</strong> (Bourne Again SHell), but others like <strong>zsh</strong>, <strong>fish</strong>, and <strong>dash</strong> also exist.</p>

<p>When you first open a terminal, you'll see a <strong>prompt</strong> — a short string of text indicating the shell is ready for input. A typical prompt looks like this:</p>

<div class="code-block"><pre><code>username@hostname:~$</code></pre></div>

<p>Let's break down the prompt anatomy: <strong>username</strong> is your login name, <strong>@</strong> separates the username from the hostname, <strong>hostname</strong> is the name of your computer, <strong>:</strong> separates the hostname from the current directory, <strong>~</strong> represents your home directory, and <strong>$</strong> indicates you're a regular user (the <strong>#</strong> symbol would indicate the root user). When you see the <code>$</code> prompt, the shell is waiting for you to type a command.</p>

<p>Beyond the graphical terminal emulator, Linux also provides <strong>virtual terminals</strong> (also called virtual consoles). These are text-only screens that run independently of your graphical desktop. You can switch to them using <strong>Ctrl+Alt+F1</strong> through <strong>Ctrl+Alt+F6</strong>. Typically, one of these (often F1 or F7 depending on your distribution) will return you to your graphical desktop. Virtual terminals are invaluable when your graphical interface crashes or becomes unresponsive — you can still log in and troubleshoot from a virtual console.</p>

<div class="code-block"><pre><code># Switch to virtual terminal 2
# Press: Ctrl+Alt+F2

# Log in at the virtual terminal
Ubuntu 22.04 LTS hostname tty2
hostname login: username
Password: 
Welcome to Ubuntu 22.04 LTS

username@hostname:~$ 

# Return to graphical desktop
# Press: Ctrl+Alt+F7 (or F1 on some systems)</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> You can customize your terminal prompt by modifying the <code>PS1</code> environment variable. For example, <code>PS1="\\u@\\h:\\w\\$ "</code> restores the default, while <code>PS1="\\$ "</code> gives you a minimal prompt. You can add colors, the current git branch, and more for a more informative prompt.</div>

<div class="important"><strong>⚠️ Important:</strong> Be careful when you see a <code>#</code> prompt instead of <code>$</code>. The <code>#</code> indicates you're logged in as the <strong>root</strong> user, who has unlimited system privileges. A single mistyped command as root can destroy your entire system. Always double-check your commands when running as root, and prefer using <code>sudo</code> for individual commands instead of logging in as root.</div>
`
    },
    {
      title: 'Navigation (pwd, ls, cd)',
      content: `
<p>Navigating the file system is one of the most fundamental skills you need as a Linux user. Unlike graphical file managers where you click through folders, the command line requires you to know where you are, what's around you, and how to move between directories. Three essential commands make this possible: <strong>pwd</strong>, <strong>ls</strong>, and <strong>cd</strong>.</p>

<p>Before diving into commands, it's crucial to understand the <strong>Linux file system hierarchy</strong>. Unlike Windows with its drive letters (C:, D:), Linux has a single unified tree starting at the <strong>root directory</strong>, represented by <code>/</code>. Everything in Linux is a file under this root — your documents, hardware devices, configuration files, and even running processes. Key directories include: <strong>/home</strong> (user home directories), <strong>/etc</strong> (system configuration files), <strong>/var</strong> (variable data like logs), <strong>/usr</strong> (user programs and data), <strong>/tmp</strong> (temporary files), <strong>/bin</strong> (essential user binaries), and <strong>/sbin</strong> (system administration binaries). Understanding this structure helps you find files and understand where things belong.</p>

<p>The <strong>pwd</strong> command stands for "print working directory." It tells you exactly where you are in the file system tree. This is especially helpful when you've navigated deep into directories and lose track of your location:</p>

<div class="code-block"><pre><code>$ pwd
/home/username

$ cd /var/log
$ pwd
/var/log</code></pre></div>

<p>The <strong>ls</strong> command lists the contents of a directory. It's one of the most frequently used commands, and it offers many options to customize its output. By default, it shows a simple columnar listing, but you'll often want more detail:</p>

<div class="code-block"><pre><code>$ ls
Desktop  Documents  Downloads  Music  Pictures  Videos

$ ls -l
total 32
drwxr-xr-x 2 username username 4096 Jan 15 09:30 Desktop
drwxr-xr-x 3 username username 4096 Jan 14 16:22 Documents
drwxr-xr-x 2 username username 4096 Jan 15 10:45 Downloads
-rw-r--r-- 1 username username  220 Jan 10 08:00 .bash_logout

$ ls -a
.  ..  .bash_history  .bash_logout  .bashrc  Desktop  Documents

$ ls -la
total 48
drwxr-xr-x 6 username username 4096 Jan 15 09:30 .
drwxr-xr-x 3 root     root     4096 Jan 10 08:00 ..
-rw-r--r-- 1 username username  220 Jan 10 08:00 .bash_logout
-rw-r--r-- 1 username username 3771 Jan 10 08:00 .bashrc
drwxr-xr-x 2 username username 4096 Jan 15 09:30 Desktop

$ ls -lh
total 32K
drwxr-xr-x 2 username username 4.0K Jan 15 09:30 Desktop
drwxr-xr-x 3 username username 4.0K Jan 14 16:22 Documents

$ ls -R /home/username
/home/username:
Desktop  Documents  Downloads

/home/username/Desktop:
notes.txt

/home/username/Documents:
report.pdf  projects</code></pre></div>

<p>Key <code>ls</code> flags to remember: <strong>-l</strong> for long format (permissions, ownership, size, date), <strong>-a</strong> to show hidden files (starting with <code>.</code>), <strong>-h</strong> for human-readable file sizes (KB, MB, GB), and <strong>-R</strong> for recursive listing of subdirectories. You can combine flags freely — <code>ls -lah</code> is a common combination.</p>

<p>The <strong>cd</strong> command changes your current directory. You can navigate using <strong>absolute paths</strong> (starting from root <code>/</code>) or <strong>relative paths</strong> (relative to your current location):</p>

<div class="code-block"><pre><code># Absolute path — starts from root
$ cd /usr/local/bin

# Relative path — relative to current directory
$ cd Documents/projects

# Go to your home directory
$ cd ~
$ cd         # also goes home

# Go up one directory level
$ cd ..

# Go to the previous directory
$ cd -

# Go to root directory
$ cd /</code></pre></div>

<p>Special directory shortcuts: <code>~</code> represents your home directory, <code>..</code> represents the parent directory, <code>.</code> represents the current directory, and <code>-</code> takes you to the previous directory you were in. The <code>cd -</code> command is particularly handy when you need to toggle between two directories.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use <strong>tab completion</strong> extensively! Start typing a directory or file name and press <strong>Tab</strong> — the shell will automatically complete the name if it's unambiguous. If multiple matches exist, press Tab twice to see all options. For example, type <code>cd Doc</code> then Tab, and it becomes <code>cd Documents/</code>. This saves enormous amounts of typing and prevents typos.</div>

<div class="important"><strong>⚠️ Important:</strong> Remember that Linux file paths use forward slashes <code>/</code> while Windows uses backslashes <code>\\</code>. Also, Linux is <strong>case-sensitive</strong> — <code>Documents</code> and <code>documents</code> are two different directories. This is a common source of confusion for users coming from Windows.</div>
`
    },
    {
      title: 'File Operations (touch, cp, mv, rm)',
      content: `
<p>Working with files is a daily task on any Linux system. Four core commands handle most file operations: <strong>touch</strong>, <strong>cp</strong>, <strong>mv</strong>, and <strong>rm</strong>. Mastering these commands gives you full control over creating, copying, moving, and deleting files.</p>

<p>The <strong>touch</strong> command serves two purposes: creating empty files and updating file timestamps. If the file doesn't exist, touch creates it as an empty file. If the file already exists, touch updates its access and modification timestamps to the current time without changing the file's contents:</p>

<div class="code-block"><pre><code># Create a new empty file
$ touch newfile.txt

# Create multiple files at once
$ touch file1.txt file2.txt file3.txt

# Update timestamp of existing file
$ ls -l notes.txt
-rw-r--r-- 1 username username 120 Jan 10 09:00 notes.txt
$ touch notes.txt
$ ls -l notes.txt
-rw-r--r-- 1 username username 120 Jan 15 14:30 notes.txt</code></pre></div>

<p>The <strong>cp</strong> command copies files and directories. By default, it copies a single file to a new location. When copying directories, you must use the <strong>-r</strong> (recursive) flag to copy all contents inside. The <strong>-i</strong> flag prompts before overwriting existing files, and <strong>-v</strong> shows what's being copied:</p>

<div class="code-block"><pre><code># Copy a file
$ cp original.txt backup.txt

# Copy a file to another directory, keeping the same name
$ cp notes.txt Documents/

# Copy a file to another directory with a new name
$ cp notes.txt Documents/notes_backup.txt

# Copy a directory recursively
$ cp -r projects/ projects_backup/

# Interactive copy — asks before overwriting
$ cp -i file.txt existing.txt
cp: overwrite 'existing.txt'? y

# Verbose copy — shows what's being done
$ cp -v report.txt Documents/
'report.txt' -> 'Documents/report.txt'

# Combine flags
$ cp -riv projects/ /tmp/projects_copy/
cp: overwrite '/tmp/projects_copy/readme.md'? y
'projects/readme.md' -> '/tmp/projects_copy/readme.md'</code></pre></div>

<p>The <strong>mv</strong> command moves files from one location to another. It also doubles as the <strong>rename</strong> command, since moving a file within the same directory effectively renames it. Unlike cp, mv doesn't need a recursive flag for directories — it moves everything automatically:</p>

<div class="code-block"><pre><code># Rename a file
$ mv oldname.txt newname.txt

# Move a file to another directory
$ mv file.txt Documents/

# Move and rename at the same time
$ mv draft.txt Documents/final.txt

# Move a directory
$ mv projects/ archive/

# Interactive move
$ mv -i file.txt /tmp/
mv: overwrite '/tmp/file.txt'? n</code></pre></div>

<p>The <strong>rm</strong> command removes (deletes) files and directories. This is one of the most dangerous commands in Linux because, by default, <strong>rm does not ask for confirmation</strong> and <strong>there is no trash can</strong> — deleted files are gone immediately. For directories with contents, use <strong>-r</strong> (recursive). The <strong>-i</strong> flag adds interactive confirmation, and <strong>-f</strong> forces deletion without prompting:</p>

<div class="code-block"><pre><code># Remove a file
$ rm unwanted.txt

# Remove multiple files
$ rm file1.txt file2.txt file3.txt

# Remove a directory and all its contents
$ rm -r old_project/

# Interactive removal — safer approach
$ rm -i important.txt
rm: remove regular file 'important.txt'? y

# Force removal (DANGEROUS — no confirmation)
$ rm -f stubborn_file.txt

# Remove directory with contents (interactive)
$ rm -ri projects/
rm: descend into directory 'projects/'? y
rm: remove regular file 'projects/notes.txt'? y</code></pre></div>

<div class="important"><strong>⚠️ Important:</strong> The command <code>rm -rf /</code> or <code>rm -rf *</code> is extremely dangerous and will delete everything on your system with no way to recover. <strong>Never run these commands</strong> unless you absolutely understand what you're doing. Always double-check the path before pressing Enter. Consider using <code>rm -i</code> by default, or add it as an alias for safety.</div>

<p>A safer alternative to <code>rm</code> is <strong>trash-cli</strong>, which moves files to a trash can instead of permanently deleting them. This gives you a chance to recover accidentally deleted files:</p>

<div class="code-block"><pre><code># Install trash-cli
$ sudo apt install trash-cli

# Move a file to trash instead of deleting
$ trash-put unwanted.txt

# List files in trash
$ trash-list

# Restore a file from trash
$ trash-restore

# Empty the trash permanently
$ trash-empty</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Add these safety aliases to your <code>.bashrc</code> file to always get a confirmation prompt before overwriting or deleting: <code>alias rm='rm -i'</code>, <code>alias cp='cp -i'</code>, and <code>alias mv='mv -i'</code>. While this can be slightly slower, it prevents costly mistakes. You can override these with <code>\\rm</code> (backslash prefix) when you're certain about the operation.</div>
`
    },
    {
      title: 'Directory Operations',
      content: `
<p>Directories (also called folders) are the organizational backbone of your Linux file system. Managing them effectively is essential for keeping your files structured and accessible. This lesson covers the commands for creating, removing, and inspecting directories.</p>

<p>The <strong>mkdir</strong> command creates new directories. By default, it creates a single directory in your current location. However, with the <strong>-p</strong> flag, you can create entire nested directory structures in one command — this is incredibly useful and saves you from creating each level individually:</p>

<div class="code-block"><pre><code># Create a single directory
$ mkdir projects

# Create multiple directories at once
$ mkdir docs images scripts

# Create nested directories without -p (fails if parent doesn't exist)
$ mkdir projects/web/frontend
mkdir: cannot create directory 'projects/web/frontend': No such file or directory

# Create nested directories with -p (creates all levels)
$ mkdir -p projects/web/frontend
$ ls -R projects/
projects/:
web

projects/web:
frontend

projects/web/frontend:
(empty)

# Create a directory with specific permissions
$ mkdir -m 755 public_dir</code></pre></div>

<p>The <strong>rmdir</strong> command removes <strong>empty</strong> directories only. If a directory contains any files or subdirectories, <code>rmdir</code> will refuse to remove it. This is a safety feature that prevents accidental data loss:</p>

<div class="code-block"><pre><code># Remove an empty directory
$ mkdir temp_dir
$ rmdir temp_dir

# Try to remove a non-empty directory (fails)
$ rmdir projects
rmdir: failed to remove 'projects': Directory not empty

# Remove a nested empty directory structure with -p
$ mkdir -p a/b/c
$ rmdir -p a/b/c
# Removes c, then b, then a — all must be empty</code></pre></div>

<p>For directories that contain files, you need to use <strong>rm -r</strong> (recursive remove). This command removes the directory and everything inside it — files, subdirectories, and all their contents. Always use this with caution:</p>

<div class="code-block"><pre><code># Remove a directory and all its contents
$ rm -r old_project/

# Interactive recursive removal (safer)
$ rm -ri old_project/
rm: descend into directory 'old_project/'? y
rm: remove regular file 'old_project/readme.md'? y
rm: remove directory 'old_project/'? y</code></pre></div>

<p>The <strong>tree</strong> command provides a visual representation of directory structures. It displays directories and files in a tree-like format, making it easy to understand the hierarchy at a glance. If it's not installed, you can install it with <code>sudo apt install tree</code>:</p>

<div class="code-block"><pre><code>$ tree projects/
projects/
├── docs
│   ├── api.md
│   └── guide.md
├── src
│   ├── main.py
│   └── utils.py
└── README.md

2 directories, 5 files

# Limit depth of tree display
$ tree -L 1 projects/
projects/
├── docs
├── src
└── README.md

2 directories, 1 file

# Show only directories
$ tree -d projects/
projects/
├── docs
└── src

2 directories</code></pre></div>

<p>The <strong>du</strong> command (disk usage) shows how much disk space a directory and its contents occupy. This is essential for finding what's consuming your storage. The <strong>-h</strong> flag makes sizes human-readable, and <strong>-s</strong> gives a summary total:</p>

<div class="code-block"><pre><code># Show disk usage of current directory and subdirectories
$ du -h
4.0K    ./docs
8.0K    ./src
16K     .

# Show summary total only
$ du -sh /home/username
2.4G    /home/username

# Show sizes of all subdirectories at one level
$ du -h --max-depth=1 /home/username
4.0K    /home/username/.config
8.0K    /home/username/Documents
1.2G    /home/username/Downloads
2.4G    /home/username

# Sort by size (largest first)
$ du -h --max-depth=1 | sort -hr
2.4G    .
1.2G    ./Downloads
8.0K    ./Documents
4.0K    ./.config</code></pre></div>

<p>The <strong>df</strong> command (disk free) shows available and used disk space on your mounted file systems. This helps you understand overall storage availability:</p>

<div class="code-block"><pre><code># Show disk space for all file systems
$ df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        50G   20G   28G  42% /
tmpfs           3.9G     0  3.9G   0% /dev/shm
/dev/sda2       200G   95G   96G  50% /home

# Show only a specific file system type
$ df -h -t ext4
Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        50G   20G   28G  42% /
/dev/sda2       200G   95G   96G  50% /home</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Combine <code>du</code> and <code>sort</code> to quickly find the largest directories: <code>du -h --max-depth=1 | sort -hr | head -10</code>. This shows the top 10 largest directories in your current location. It's an excellent way to track down what's eating your disk space.</div>

<div class="important"><strong>⚠️ Important:</strong> Always use <code>rmdir</code> for empty directories as a safe habit. Reserve <code>rm -r</code> for directories that genuinely contain content you want to remove. Before running <code>rm -r</code>, consider using <code>tree</code> or <code>ls -R</code> to review what will be deleted — there's no undo.</div>
`
    },
    {
      title: 'Viewing Files (cat, less, head, tail)',
      content: `
<p>Reading files is something you'll do constantly on the command line. Linux provides several commands for viewing file contents, each suited to different situations — from quick peeks at small files to scanning through massive log files. Understanding when to use each one makes you far more efficient.</p>

<p>The <strong>cat</strong> command (short for "concatenate") is the simplest way to view a file's contents. It reads the entire file and outputs it to the terminal. It's best for short files that fit on one screen. You can also use cat to concatenate multiple files together:</p>

<div class="code-block"><pre><code># View a file
$ cat hello.txt
Hello, World!
Welcome to Linux.

# View multiple files
$ cat header.txt body.txt footer.txt
=== Header ===
This is the body content.
=== Footer ===

# Concatenate files into a new file
$ cat part1.txt part2.txt > combined.txt

# Number all lines
$ cat -n hello.txt
     1  Hello, World!
     2  Welcome to Linux.

# Number non-blank lines only
$ cat -b hello.txt
     1  Hello, World!
     2  Welcome to Linux.

# Show end-of-line markers with $
$ cat -E script.sh
echo "hello"$
exit 0$</code></pre></div>

<p>For larger files, <strong>less</strong> is the go-to command. Unlike cat, which dumps the entire file at once, less displays one screen at a time and lets you navigate through the file interactively. The name is a play on the saying "less is more" — it's the successor to the older <code>more</code> command with more features:</p>

<div class="code-block"><pre><code># Open a file in less
$ less /var/log/syslog</code></pre></div>

<p>When inside <code>less</code>, use these navigation keys:</p>

<div class="code-block"><pre><code># Navigation in less:
q         - Quit
Space     - Forward one page
b         - Backward one page
/down     - Search forward for "down"
n         - Next search match
N         - Previous search match
g         - Go to beginning of file
G         - Go to end of file
/pattern  - Search forward for pattern
?pattern  - Search backward for pattern
j         - Down one line
k         - Up one line
h         - Help screen</code></pre></div>

<p>The <strong>head</strong> command displays the first N lines of a file. By default, it shows the first 10 lines, which is perfect for quickly checking the beginning of a file without opening the whole thing:</p>

<div class="code-block"><pre><code># Show first 10 lines (default)
$ head /etc/passwd
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
...

# Show first 5 lines
$ head -n 5 /etc/passwd
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
sync:x:4:65534:sync:/bin:/bin/sync

# Show first 20 bytes
$ head -c 20 /etc/passwd
root:x:0:0:root:/roo</code></pre></div>

<p>The <strong>tail</strong> command is the counterpart to head — it shows the last N lines of a file. Its most powerful feature is the <strong>-f</strong> (follow) flag, which watches the file in real time and displays new lines as they're added. This is indispensable for monitoring log files:</p>

<div class="code-block"><pre><code># Show last 10 lines (default)
$ tail /var/log/syslog
Jan 15 14:30:01 hostname systemd[1]: Started Session 42.
Jan 15 14:31:12 hostname cron[1234]: Running scheduled task...

# Show last 20 lines
$ tail -n 20 /var/log/syslog

# Follow a log file in real time
$ tail -f /var/log/syslog
Jan 15 14:30:01 hostname systemd[1]: Started Session 42.
Jan 15 14:32:45 hostname kernel: [12345.678] new event...
(live output continues — press Ctrl+C to stop)

# Follow with line numbers
$ tail -f -n 50 /var/log/syslog</code></pre></div>

<p>Several other useful file-viewing commands deserve mention. The <strong>tac</strong> command is cat reversed — it displays the file with lines in reverse order (last line first). The <strong>nl</strong> command numbers lines, similar to <code>cat -n</code> but with more formatting options. The <strong>wc</strong> command (word count) gives you quick statistics about a file:</p>

<div class="code-block"><pre><code># Reverse cat — show file with lines in reverse order
$ tac log.txt
Last event occurred
Second event occurred
First event occurred

# Number lines with nl
$ nl todo.txt
     1  Fix bug in login
     2  Update documentation
     3  Deploy to production

# Word count — lines, words, bytes
$ wc README.md
  42  287  1945 README.md

# Count only lines
$ wc -l README.md
42 README.md

# Count only words
$ wc -w README.md
287 README.md

# Count lines in multiple files
$ wc -l *.txt
  42 README.md
  15 notes.txt
  57 total</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use <code>tail -f</code> with <code>less</code> for the best of both worlds: <code>less +F /var/log/syslog</code>. This starts less in "follow" mode. You can press <strong>Ctrl+C</strong> to stop following and navigate normally (search, scroll), then press <strong>F</strong> again to resume following. It's more powerful than <code>tail -f</code> because you can search and navigate the entire file.</div>

<div class="important"><strong>⚠️ Important:</strong> Never use <code>cat</code> to view binary files (images, executables, compressed files). It will output garbled characters that can corrupt your terminal display. If this happens, type <code>reset</code> to restore your terminal. Instead, use <code>file</code> to check a file's type first: <code>file mystery_file</code> will tell you what kind of file it is.</div>
`
    },
    {
      title: 'Wildcards and Globbing',
      content: `
<p><strong>Wildcards</strong> (also called <strong>glob patterns</strong>) are special characters that the shell expands to match file and directory names. Instead of typing every filename manually, you can use patterns to operate on multiple files at once. This process is called <strong>globbing</strong>, and it's one of the most powerful features of the Linux shell.</p>

<p>It's important to understand that <strong>the shell performs globbing before the command runs</strong>. When you type <code>ls *.txt</code>, the shell finds all files matching that pattern and passes them as arguments to <code>ls</code>. The <code>ls</code> command never sees the <code>*.txt</code> pattern — it only receives the expanded list of filenames.</p>

<p>The <strong>*</strong> wildcard matches zero or more of any character. It's the most commonly used wildcard and incredibly versatile:</p>

<div class="code-block"><pre><code># Match all text files
$ ls *.txt
notes.txt  readme.txt  todo.txt

# Match all files starting with "report"
$ ls report*
report_jan.pdf  report_feb.pdf  report_summary.txt

# Match all files in all subdirectories
$ ls */
docs/notes.txt  src/main.py  tests/test.py

# Remove all .log files
$ rm *.log

# Copy all PDF files to a directory
$ cp *.pdf Documents/pdfs/</code></pre></div>

<p>The <strong>?</strong> wildcard matches exactly one character. It's more restrictive than <code>*</code> and useful when you know the exact length of the filename or want to match a specific position:</p>

<div class="code-block"><pre><code># Match files like file1, file2, fileA
$ ls file?
file1  file2  fileA

# Match three-letter filenames
$ ls ???
cat  dog  run

# Match log files with a single digit
$ ls log_202?.txt
log_2020.txt  log_2021.txt  log_2022.txt

# Match a specific pattern width
$ ls image_??.png
image_01.png  image_02.png  image_10.png</code></pre></div>

<p>The <strong>[ ]</strong> wildcard matches any single character inside the brackets. This is called a <strong>character class</strong>. You can specify individual characters or a range:</p>

<div class="code-block"><pre><code># Match file1, file2, or file3
$ ls file[123].txt
file1.txt  file2.txt  file3.txt

# Match any lowercase vowel
$ ls word[aeiou].txt
worda.txt  worde.txt  wordo.txt

# Match any digit using a range
$ ls chapter[0-9].md
chapter0.md  chapter1.md  chapter2.md

# Match any letter (uppercase or lowercase)
$ ls [a-zA-Z]*.txt
Apple.txt  banana.txt  Cherry.txt

# Combine with other wildcards
$ ls file[0-9]*.txt
file1.txt  file10.txt  file99_extra.txt</code></pre></div>

<p>The <strong>[!]</strong> pattern (or <strong>[^]</strong> in some shells) is the <strong>negation</strong> — it matches any character NOT inside the brackets:</p>

<div class="code-block"><pre><code># Match files that don't start with a digit
$ ls [!0-9]*
README.md  notes.txt  config.yaml

# Match files that don't end with a number
$ ls *[!0-9].txt
notes.txt  readme.txt</code></pre></div>

<p><strong>Brace expansion</strong> <code>{ }</code> is not technically globbing — it generates strings regardless of whether matching files exist. It's incredibly useful for creating or referencing multiple similar paths:</p>

<div class="code-block"><pre><code># Create multiple directories at once
$ mkdir -p project/{src,docs,tests,config}

# Create nested brace expansions
$ mkdir -p project/{src/{main,utils},docs/{api,guides},tests}

# Copy a file with a backup extension
$ cp config.yaml{,.backup}
# Expands to: cp config.yaml config.yaml.backup

# Reference multiple similar paths
$ ls /var/log/{syslog,auth,kern}.log
/var/log/auth.log  /var/log/kern.log  /var/log/syslog.log

# Generate sequences
$ echo file{1..5}.txt
file1.txt file2.txt file3.txt file4.txt file5.txt

# Generate with step
$ echo {0..20..5}
0 5 10 15 20

# Generate letter sequences
$ echo {a..e}
a b c d e</code></pre></div>

<p>Extended globbing provides even more powerful patterns. In bash, enable it with <code>shopt -s extglob</code>:</p>

<div class="code-block"><pre><code># Enable extended globbing
$ shopt -s extglob

# Match everything EXCEPT .txt files
$ ls !(*.txt)
image.png  script.sh  data.csv

# Match one or more occurrences
$ ls file+(.txt)
file.txt  file.txt.txt

# Match zero or one occurrence
$ ls file?(.txt)
file  file.txt</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> If a glob pattern doesn't match any files, bash leaves the pattern as-is by default (e.g., <code>ls *.xyz</code> shows <code>ls: cannot access '*.xyz'</code>). Set <code>shopt -s nullglob</code> to make unmatched patterns expand to nothing instead, which is safer in scripts. Also, always use <code>echo</code> or <code>ls</code> with your pattern first to verify what it matches before running a destructive command like <code>rm</code>.</div>

<div class="important"><strong>⚠️ Important:</strong> Be extremely careful with wildcards in <code>rm</code> commands. A stray space can be disastrous — <code>rm *</code> deletes everything, but <code>rm * .txt</code> (with an accidental space) deletes everything first, then tries to delete <code>.txt</code>. Always test your glob patterns with <code>ls</code> before using them with <code>rm</code> to see exactly which files will be affected.</div>
`
    },
    {
      title: 'Shell Basics',
      content: `
<p>The <strong>shell</strong> is the program that interprets your commands, executes them, and returns results. It's the layer between you and the operating system kernel. Understanding how the shell works helps you use it more effectively and avoid common pitfalls.</p>

<p>The most common shell on Linux is <strong>bash</strong> (Bourne Again SHell). It's the default shell on most Linux distributions and provides a rich set of features including command history, tab completion, aliases, and scripting capabilities. However, bash is not your only option. <strong>zsh</strong> (Z Shell) offers advanced features like better tab completion, spelling correction, and shared history across sessions. <strong>fish</strong> (Friendly Interactive Shell) focuses on user-friendliness with syntax highlighting and auto-suggestions out of the box. <strong>dash</strong> (Debian Almquist Shell) is a lightweight POSIX-compliant shell often used for system scripts because it's faster than bash. You can check your current shell with <code>echo $SHELL</code> and list available shells in <code>/etc/shells</code>.</p>

<div class="code-block"><pre><code># Check your current shell
$ echo $SHELL
/bin/bash

# List available shells
$ cat /etc/shells
/bin/sh
/bin/bash
/usr/bin/zsh
/usr/bin/fish
/bin/dash

# Temporarily switch to another shell
$ zsh
$ exit    # return to bash

# Check the version of your shell
$ bash --version
GNU bash, version 5.1.16(1)-release</code></pre></div>

<p>Commands in the shell come in two types: <strong>shell builtins</strong> and <strong>external commands</strong>. Builtins are commands built into the shell itself — they don't exist as separate files on disk. External commands are separate programs stored in directories like <code>/bin</code>, <code>/usr/bin</code>, and <code>/usr/local/bin</code>. The <strong>type</strong> command tells you which type a command is:</p>

<div class="code-block"><pre><code># Check command type
$ type cd
cd is a shell builtin

$ type ls
ls is aliased to 'ls --color=auto'

$ type /usr/bin/ls
/usr/bin/ls is /usr/bin/ls

$ type echo
echo is a shell builtin

$ type mkdir
mkdir is /usr/bin/mkdir

# Use the command builtin to bypass aliases/functions
$ command ls    # runs the actual ls, not any alias</code></pre></div>

<p><strong>Shell expansion</strong> is how the shell processes your command line before executing it. Understanding the order of expansion helps you predict how commands will behave. The main types are: <strong>brace expansion</strong> (<code>{a,b,c}</code>), <strong>tilde expansion</strong> (<code>~</code> becomes your home directory), <strong>parameter expansion</strong> (<code>$VAR</code>), <strong>command substitution</strong> (<code>$(command)</code>), and <strong>arithmetic expansion</strong> (<code>$((1+2))</code>):</p>

<div class="code-block"><pre><code># Tilde expansion
$ echo ~
/home/username

$ echo ~/Documents
/home/username/Documents

# Parameter expansion
$ echo $HOME
/home/username

$ echo "Hello, $USER"
Hello, username

# Command substitution
$ echo "Today is $(date)"
Today is Mon Jan 15 14:30:00 UTC 2024

$ echo "Files: $(ls | wc -l)"
Files: 12

# Arithmetic expansion
$ echo $((2 + 3))
5

$ echo $((10 * 5 / 2))
25</code></pre></div>

<p><strong>Quoting</strong> controls how the shell interprets special characters. There are three main types: single quotes, double quotes, and backslash escaping. <strong>Single quotes</strong> preserve everything literally — no expansion occurs inside them. <strong>Double quotes</strong> allow parameter expansion and command substitution but prevent word splitting and globbing. The <strong>backslash</strong> escapes the single character that follows it:</p>

<div class="code-block"><pre><code># No quotes — variable expansion AND word splitting
$ NAME="hello world"
$ echo $NAME
hello world

# Double quotes — variable expansion, NO word splitting
$ echo "$NAME"
hello world

# Single quotes — NO expansion, everything literal
$ echo '$NAME'
$NAME

# Backslash escaping
$ echo "The price is \$50"
The price is $50

$ echo "Path: \\home\\username"
Path: \\home\\username

# Different quoting for filenames with spaces
$ cat "my document.txt"
$ cat my\\ document.txt</code></pre></div>

<p>The shell lets you combine and organize commands in powerful ways. Use a <strong>semicolon</strong> <code>;</code> to run multiple commands sequentially on one line. Use <strong>parentheses</strong> <code>( )</code> to group commands — they run in a subshell, which means environment changes (like directory changes) don't affect your current shell:</p>

<div class="code-block"><pre><code># Run multiple commands sequentially
$ echo "Step 1"; echo "Step 2"; echo "Step 3"
Step 1
Step 2
Step 3

# Group commands in a subshell
$ (cd /tmp; echo "I'm in: $(pwd)")
I'm in: /tmp
$ pwd
/home/username    # back to original directory!

# Without grouping — cd persists
$ cd /tmp; echo "I'm in: $(pwd)"
I'm in: /tmp
$ pwd
/tmp    # still in /tmp!</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use <code>$(command)</code> for command substitution instead of the older backtick syntax <code>\`command\`</code>. The <code>$()</code> form is easier to read, easier to nest, and less prone to quoting errors. For example: <code>echo "Kernel: $(uname -r)"</code> is clearer than <code>echo "Kernel: \`uname -r\`"</code>.</div>

<div class="important"><strong>⚠️ Important:</strong> Always use double quotes around variable references in scripts to prevent word splitting and globbing bugs. <code>"$VAR"</code> is almost always safer than <code>$VAR</code>. A filename with spaces like <code>my file.txt</code> would break into two arguments without quotes, potentially causing data loss.</div>
`
    },
    {
      title: 'Environment Variables',
      content: `
<p><strong>Environment variables</strong> are named values that affect the behavior of processes running on your system. They store configuration information like your home directory path, preferred text editor, the directories where your shell looks for commands, and much more. Understanding environment variables is essential for customizing your Linux experience and troubleshooting issues.</p>

<p>Environment variables exist at two levels: <strong>shell variables</strong> (local to the current shell process) and <strong>environment variables</strong> (inherited by child processes). When you set a variable without <code>export</code>, it's only available in the current shell. When you <code>export</code> it, child processes can also access it. This distinction matters when running scripts — they run in child processes and can only see exported variables.</p>

<p>Here are the most common and important environment variables you'll encounter:</p>

<div class="code-block"><pre><code># HOME — your home directory
$ echo $HOME
/home/username

# PATH — directories where the shell looks for commands
$ echo $PATH
/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin

# USER — your login name
$ echo $USER
username

# SHELL — your default shell
$ echo $SHELL
/bin/bash

# PWD — your current working directory
$ echo $PWD
/home/username

# TERM — your terminal type
$ echo $TERM
xterm-256color

# EDITOR — your default text editor
$ echo $EDITOR
nano</code></pre></div>

<p>The <strong>PATH</strong> variable deserves special attention. It's a colon-separated list of directories that the shell searches when you type a command. When you run <code>ls</code>, the shell looks through each directory in PATH until it finds the <code>ls</code> program. If a command isn't in any PATH directory, you'll get a "command not found" error. This is why you need to add custom directories to PATH when installing software in non-standard locations.</p>

<p>Use the <strong>env</strong> or <strong>printenv</strong> commands to view all environment variables. <code>printenv</code> can also show a specific variable by name:</p>

<div class="code-block"><pre><code># View all environment variables
$ env
SHELL=/bin/bash
HOME=/home/username
USER=username
PATH=/usr/local/bin:/usr/bin:/bin
LANG=en_US.UTF-8
TERM=xterm-256color
...

# Alternative: print all variables
$ printenv

# Print a specific variable
$ printenv HOME
/home/username

# Another way to view a specific variable
$ echo $HOME
/home/username</code></pre></div>

<p>To set a variable, use the <code>=</code> assignment. To make it available to child processes, use <strong>export</strong>. To remove a variable entirely, use <strong>unset</strong>:</p>

<div class="code-block"><pre><code># Set a shell variable (local only)
$ MY_VAR="hello"
$ echo $MY_VAR
hello

# Child process can't see it
$ bash -c 'echo $MY_VAR'
(empty output)

# Export it — now child processes can see it
$ export MY_VAR
$ bash -c 'echo $MY_VAR'
hello

# Set and export in one step
$ export ANOTHER_VAR="world"

# Modify an existing variable (like adding to PATH)
$ export PATH="$PATH:/home/username/bin"
$ echo $PATH
/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:/home/username/bin

# Remove a variable
$ unset MY_VAR
$ echo $MY_VAR
(empty output)</code></pre></div>

<p>Variables set in the terminal only last for that session. To make them <strong>persistent</strong>, add them to your shell configuration files. The two main files are <strong>~/.bashrc</strong> (loaded for each new interactive shell) and <strong>~/.profile</strong> (loaded at login). The convention is to put aliases and interactive settings in <code>.bashrc</code> and environment variables and PATH modifications in <code>.profile</code>:</p>

<div class="code-block"><pre><code># Add a variable to .bashrc
$ echo 'export EDITOR="vim"' >> ~/.bashrc

# Add a custom directory to PATH in .bashrc
$ echo 'export PATH="$PATH:/home/username/scripts"' >> ~/.bashrc

# Reload .bashrc to apply changes immediately
$ source ~/.bashrc
# Or equivalently:
$ . ~/.bashrc

# Verify the changes
$ echo $EDITOR
vim</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Always quote your variable assignments: <code>export MY_VAR="some value"</code>, not <code>export MY_VAR=some value</code> (the latter will fail). When appending to PATH, use <code>export PATH="$PATH:/new/dir"</code> — the double quotes prevent issues with spaces and ensure <code>$PATH</code> is expanded before the new directory is appended.</div>

<div class="important"><strong>⚠️ Important:</strong> Be careful when modifying <code>PATH</code>. If you accidentally set <code>PATH=""</code> or forget to include existing directories, you won't be able to run basic commands like <code>ls</code> or <code>cd</code>. Always use <code>PATH="$PATH:/new/directory"</code> (appending) or <code>PATH="/new/directory:$PATH"</code> (prepending) to preserve the existing PATH. If you break your PATH, you can restore it with <code>export PATH="/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"</code>.</div>
`
    },
    {
      title: 'Command History',
      content: `
<p>The shell keeps a record of every command you type, known as your <strong>command history</strong>. This feature saves you from retyping long commands, lets you review what you've done, and helps you repeat previous operations efficiently. Mastering history navigation dramatically speeds up your command-line workflow.</p>

<p>The <strong>history</strong> command displays your command history with line numbers. Each command is stored with its number, making it easy to reference and re-execute specific entries:</p>

<div class="code-block"><pre><code># View your command history
$ history
    1  ls -la
    2  cd Documents
    3  cat notes.txt
    4  pwd
    5  grep "error" /var/log/syslog
    6  ssh user@server.example.com
    7  sudo apt update
    8  nano config.yaml
    9  cp config.yaml config.yaml.bak
   10  history

# View the last 5 commands
$ history 5
    6  ssh user@server.example.com
    7  sudo apt update
    8  nano config.yaml
    9  cp config.yaml config.yaml.bak
   10  history 5</code></pre></div>

<p>The <strong>!!</strong> shortcut repeats the last command. This is especially useful when you forget to use <code>sudo</code> — just type <code>sudo !!</code> to rerun the previous command with elevated privileges:</p>

<div class="code-block"><pre><code># Repeat the last command
$ ls -la
(total listing...)
$ !!
ls -la
(total listing again...)

# Common use: add sudo to the last command
$ apt install vim
E: Could not open lock file - open (13: Permission denied)
$ sudo !!
sudo apt install vim
Reading package lists... Done</code></pre></div>

<p>You can repeat commands by their <strong>history number</strong> using <strong>!n</strong>, or by a <strong>prefix</strong> using <strong>!string</strong>:</p>

<div class="code-block"><pre><code># Repeat command number 5
$ !5
grep "error" /var/log/syslog

# Repeat the most recent command starting with "ssh"
$ !ssh
ssh user@server.example.com

# Repeat the most recent command starting with "sudo"
$ !sudo
sudo apt update

# Print the command without executing it (useful for verification)
$ !ssh:p
ssh user@server.example.com</code></pre></div>

<p>One of the most powerful history features is <strong>reverse search</strong>, activated with <strong>Ctrl+R</strong>. It lets you search through your history interactively by typing part of the command. The shell shows the most recent match as you type:</p>

<div class="code-block"><pre><code># Press Ctrl+R, then type a search term
(reverse-i-search)'ssh': ssh user@server.example.com

# Press Ctrl+R again to cycle through older matches
(reverse-i-search)'ssh': ssh admin@backup-server.com

# Press Enter to execute the matched command
# Press Right arrow to edit the matched command before running
# Press Ctrl+G to cancel the search</code></pre></div>

<p>The shell stores your history in a file defined by the <strong>HISTFILE</strong> variable (default: <code>~/.bash_history</code>). The <strong>HISTSIZE</strong> variable controls how many commands are kept in memory for the current session, and <strong>HISTFILESIZE</strong> controls how many are saved to disk:</p>

<div class="code-block"><pre><code># Check history settings
$ echo $HISTFILE
/home/username/.bash_history

$ echo $HISTSIZE
1000

$ echo $HISTFILESIZE
2000

# Increase history size
$ export HISTSIZE=5000
$ export HISTFILESIZE=10000</code></pre></div>

<p>The <strong>HISTCONTROL</strong> variable controls what gets saved to history. It accepts these values: <strong>ignorespace</strong> (commands starting with a space are not saved), <strong>ignoredups</strong> (duplicate consecutive commands are not saved), and <strong>ignoreboth</strong> (both ignorespace and ignoredups):</p>

<div class="code-block"><pre><code># Set HISTCONTROL
$ export HISTCONTROL=ignoreboth

# With ignorespace: a leading space prevents saving
$  secret-command-here   # won't appear in history

# With ignoredups: repeating the same command only saves once
$ ls
$ ls
$ ls
# Only one "ls" appears in history

# Erase duplicates across the entire history
$ export HISTCONTROL=erasedups:ignorespace</code></pre></div>

<div class="code-block"><pre><code># Clear the current session's history
$ history -c

# Save the current history to the history file
$ history -w

# Clear the history file completely
$ history -c && history -w</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use <strong>Ctrl+R</strong> as your primary way to recall commands — it's much faster than pressing the Up arrow repeatedly. Also, write your commands with care — they'll be in your history for future reference! If you ever need to run a sensitive command (with a password, for instance), prefix it with a space to prevent it from being saved when <code>HISTCONTROL</code> includes <code>ignorespace</code>.</div>

<div class="important"><strong>⚠️ Important:</strong> Your bash history file is stored as plain text in <code>~/.bash_history</code>. Anyone with read access to your home directory can see your command history. Avoid typing passwords directly in commands, and use the space-prefix trick for sensitive commands. For scripts that require credentials, use environment variables or configuration files with restricted permissions instead.</div>
`
    },
    {
      title: 'Aliases',
      content: `
<p><strong>Aliases</strong> are shortcuts that let you create custom commands or modify the behavior of existing ones. They're one of the simplest yet most powerful customization tools in the shell. With aliases, you can turn long, complex commands into short, memorable shortcuts — making your workflow faster and less error-prone.</p>

<p>The <strong>alias</strong> command creates an alias. The syntax is straightforward: <code>alias name='command'</code>. Note the lack of spaces around the equals sign and the use of single quotes around the command (which prevents the shell from expanding variables at definition time):</p>

<div class="code-block"><pre><code># Create a simple alias
$ alias ll='ls -la'

$ ll
total 48
drwxr-xr-x 6 username username 4096 Jan 15 09:30 .
drwxr-xr-x 3 root     root     4096 Jan 10 08:00 ..
-rw-r--r-- 1 username username  220 Jan 10 08:00 .bash_logout

# Create another alias
$ alias cls='clear'

# View all currently defined aliases
$ alias
alias cls='clear'
alias ll='ls -la'
alias ls='ls --color=auto'</code></pre></div>

<p>Here are some of the most useful and common aliases that Linux users set up:</p>

<div class="code-block"><pre><code># File listing shortcuts
alias ll='ls -la'           # long listing with hidden files
alias la='ls -A'            # show hidden files (except . and ..)
alias l='ls -CF'            # compact with file type indicators
alias lt='ls -ltr'          # sorted by modification time (newest last)
alias lS='ls -lSr'          # sorted by size (largest last)

# Navigation shortcuts
alias ..='cd ..'
alias ...='cd ../..'
alias ....='cd ../../..'
alias -- -='cd -'            # go to previous directory

# Safety aliases — add confirmation prompts
alias rm='rm -i'
alias cp='cp -i'
alias mv='mv -i'
alias mkdir='mkdir -p'

# Useful shortcuts
alias cls='clear'
alias h='history'
alias path='echo $PATH | tr ":" "\\n"'
alias now='date +"%Y-%m-%d %H:%M:%S"'
alias ports='netstat -tulanp'</code></pre></div>

<p><strong>Safety aliases</strong> are among the most important aliases you can set up. By aliasing <code>rm</code>, <code>cp</code>, and <code>mv</code> to their interactive versions (<code>-i</code> flag), you'll get a confirmation prompt before any file is overwritten or deleted. This simple step has saved countless users from accidental data loss:</p>

<div class="code-block"><pre><code># Without safety alias — no confirmation
$ rm important.txt
(immediately deleted — no warning!)

# With safety alias — confirmation required
$ alias rm='rm -i'
$ rm important.txt
rm: remove regular file 'important.txt'? n
(file is saved!)

# Override the alias when you're sure
$ \rm temp_file.txt
(deleted without confirmation)

# Or use the full path
$ /bin/rm temp_file.txt</code></pre></div>

<p>Aliases are session-specific — they disappear when you close the terminal. To make them <strong>permanent</strong>, add them to your <code>~/.bashrc</code> file. This file is loaded every time you start a new bash shell:</p>

<div class="code-block"><pre><code># Add aliases to .bashrc
$ echo "alias ll='ls -la'" >> ~/.bashrc
$ echo "alias rm='rm -i'" >> ~/.bashrc
$ echo "alias update='sudo apt update && sudo apt upgrade'" >> ~/.bashrc

# Or edit .bashrc directly
$ nano ~/.bashrc

# Reload .bashrc to apply changes immediately
$ source ~/.bashrc</code></pre></div>

<p>To remove an alias, use the <strong>unalias</strong> command. To remove all aliases, use <code>unalias -a</code>:</p>

<div class="code-block"><pre><code># Remove a specific alias
$ unalias cls

# Remove all aliases
$ unalias -a</code></pre></div>

<p>Aliases have <strong>limitations</strong>. They can't accept arguments in the middle of a command — arguments are always appended to the end. They also can't contain control flow statements like <code>if</code> or <code>for</code>. For these cases, use <strong>shell functions</strong>, which are more powerful and flexible:</p>

<div class="code-block"><pre><code># An alias can't do this — arguments go to the end
alias mkcd='mkdir $1 && cd $1'    # DOESN'T WORK

# A function CAN do this
mkcd() {
    mkdir -p "$1" && cd "$1"
}

# Usage
$ mkcd new_project

# Another useful function — extract any archive
extract() {
    if [ -f "$1" ]; then
        case "$1" in
            *.tar.bz2) tar xjf "$1" ;;
            *.tar.gz)  tar xzf "$1" ;;
            *.bz2)     bunzip2 "$1" ;;
            *.rar)     unrar x "$1" ;;
            *.gz)      gunzip "$1" ;;
            *.tar)     tar xf "$1" ;;
            *.tbz2)    tar xjf "$1" ;;
            *.tgz)     tar xzf "$1" ;;
            *.zip)     unzip "$1" ;;
            *.Z)       uncompress "$1" ;;
            *)         echo "Unknown format: $1" ;;
        esac
    else
        echo "'$1' is not a valid file"
    fi
}</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Organize your aliases by grouping them in <code>~/.bash_aliases</code> and adding <code>[ -f ~/.bash_aliases ] && . ~/.bash_aliases</code> to your <code>.bashrc</code>. Many distributions already include this line. This keeps your aliases separate from other shell configuration, making them easier to manage and port to other systems.</div>

<div class="important"><strong>⚠️ Important:</strong> When you alias a standard command like <code>rm='rm -i'</code>, remember that scripts running in non-interactive shells typically don't load your aliases. So the safety net only applies to your interactive terminal sessions. Don't rely on aliases for security in scripts — always use explicit flags there.</div>
`
    },
    {
      title: 'Keyboard Shortcuts',
      content: `
<p>Keyboard shortcuts are the secret to becoming truly fast on the command line. While you can get by typing everything out, learning these shortcuts transforms you from a slow typist into a command-line power user. The bash shell (and most others) support a rich set of shortcuts based on the Emacs text editor's keybindings.</p>

<p><strong>Cursor movement</strong> shortcuts let you jump around the current command line without reaching for the arrow keys. These save enormous amounts of time when editing long commands:</p>

<div class="code-block"><pre><code># Cursor Movement Shortcuts
Ctrl+A    Move cursor to the beginning of the line
Ctrl+E    Move cursor to the end of the line
Alt+F     Move cursor forward one word
Alt+B     Move cursor backward one word
Ctrl+F    Move cursor forward one character
Ctrl+B    Move cursor backward one character</code></pre></div>

<div class="code-block"><pre><code># Example: editing a long command
$ ssh -i ~/.ssh/my_key.pem admin@web-server-01.example.com -p 2222

# Press Ctrl+A — cursor jumps to the beginning
$ |ssh -i ~/.ssh/my_key.pem admin@web-server-01.example.com -p 2222

# Press Alt+F — cursor jumps forward one word
$ ssh| -i ~/.ssh/my_key.pem admin@web-server-01.example.com -p 2222

# Press Alt+F again — cursor jumps to next word
$ ssh -i| ~/.ssh/my_key.pem admin@web-server-01.example.com -p 2222</code></pre></div>

<p><strong>Editing</strong> shortcuts let you delete and yank (paste) text efficiently. The "kill ring" stores deleted text that you can paste back with Ctrl+Y, similar to a clipboard:</p>

<div class="code-block"><pre><code># Editing Shortcuts
Ctrl+U    Cut (kill) from cursor to beginning of line
Ctrl+K    Cut (kill) from cursor to end of line
Ctrl+W    Cut (kill) the word before the cursor
Ctrl+Y    Paste (yank) the last killed text
Alt+D     Cut (kill) the word after the cursor
Alt+Backspace  Cut (kill) the word before the cursor (like Ctrl+W)
Ctrl+T    Swap the last two characters before the cursor
Alt+T     Swap the last two words before the cursor</code></pre></div>

<div class="code-block"><pre><code># Example: using kill and yank
$ echo "hello world" | grep "pattern" | sort -r

# Press Ctrl+A, then Ctrl+K — cuts entire line
$ |                               (line is now empty)

# Type a new command
$ cat data.txt

# Press Ctrl+Y — paste the killed line
$ cat data.txtecho "hello world" | grep "pattern" | sort -r
# (you'd typically use this more carefully!)</code></pre></div>

<p><strong>Process control</strong> shortcuts manage running processes. These are essential for stopping runaway commands, suspending jobs, and signaling the end of input:</p>

<div class="code-block"><pre><code># Process Control Shortcuts
Ctrl+C    Interrupt — terminate the current running command
Ctrl+Z    Suspend — pause the current job and put it in background
Ctrl+D    End of input — close the shell (like typing exit)

# Using Ctrl+Z with job control
$ sleep 100
^Z
[1]+  Stopped    sleep 100

$ jobs
[1]+  Stopped    sleep 100

$ bg        # resume in background
[1]+ sleep 100 &

$ fg        # bring back to foreground
sleep 100

$ jobs
(no jobs — it's running in foreground)</code></pre></div>

<p><strong>Screen control</strong> shortcuts manage your terminal display:</p>

<div class="code-block"><pre><code># Screen Control Shortcuts
Ctrl+L    Clear the screen (equivalent to the clear command)
Ctrl+S    Pause terminal output (XOFF)
Ctrl+Q    Resume terminal output (XON)</code></pre></div>

<p>The <strong>Ctrl+S</strong> shortcut is important to know because you might accidentally press it and think your terminal is frozen. If your terminal seems unresponsive, try pressing <strong>Ctrl+Q</strong> to resume output — this is one of the most common "my terminal is broken" situations.</p>

<p><strong>Tab completion</strong> is perhaps the single most important productivity feature. Press Tab once to auto-complete a command or filename if there's only one match, or press Tab twice to see all possible completions:</p>

<div class="code-block"><pre><code># Command completion
$ syslo[TAB]      → $ syslog-summary
$ l[TAB][TAB]     → Shows: ls  ld  ln  logname  lsblk  lscpu ...

# Filename completion
$ cat Doc[TAB]    → $ cat Documents/
$ cat Documents/no[TAB] → $ cat Documents/notes.txt

# Command option completion (with bash-completion package)
$ tar -[TAB][TAB]
--create   --diff     --extract  --list     --update</code></pre></div>

<p><strong>Job control</strong> commands work hand-in-hand with Ctrl+Z to manage background and suspended processes:</p>

<div class="code-block"><pre><code># Start a long-running process
$ find / -name "*.log" > results.txt

# Suspend it with Ctrl+Z
^Z
[1]+  Stopped    find / -name "*.log" > results.txt

# Continue it in the background
$ bg
[1]+ find / -name "*.log" > results.txt &

# Start another process directly in background
$ sleep 60 &
[2] 12345

# List all background jobs
$ jobs
[1]-  Running    find / -name "*.log" > results.txt &
[2]+  Running    sleep 60 &

# Bring job 1 back to foreground
$ fg %1
find / -name "*.log" > results.txt

# Kill a background job
$ kill %2
[2]+  Terminated  sleep 60</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> If you use Vi/Vim, you can switch bash to Vi mode with <code>set -o vi</code>. This gives you modal editing — press Esc to enter normal mode where you can use h, j, k, l for movement, dd to delete a line, and more. Switch back with <code>set -o emacs</code>. Add your preference to <code>.bashrc</code> to make it permanent.</div>

<div class="important"><strong>⚠️ Important:</strong> Be careful with <strong>Ctrl+D</strong> in the shell — it sends EOF (End of File), which logs you out if there's no command on the line. It's the same as typing <code>exit</code>. If you accidentally press it, you'll close your terminal session. To prevent accidental logouts, add <code>set -o ignoreeof</code> to your <code>.bashrc</code> — this requires pressing Ctrl+D 10 times before logging out.</div>
`
    },
    {
      title: 'Finding Files (find, locate, which)',
      content: `
<p>Finding files on a Linux system is a skill you'll use constantly. Whether you're tracking down a configuration file, locating a downloaded document, or finding where a program is installed, Linux provides several powerful tools for the job. Each has its strengths and ideal use cases.</p>

<p>The <strong>find</strong> command is the most powerful and flexible file-searching tool. It searches a directory tree in real time, evaluating each file against criteria you specify. While it can be slower than other tools for broad searches, its precision and versatility make it indispensable:</p>

<div class="code-block"><pre><code># Basic find — list all files in current directory and subdirectories
$ find .
.
./Documents
./Documents/notes.txt
./Documents/report.pdf
./scripts
./scripts/deploy.sh

# Find by name
$ find /home/username -name "notes.txt"
/home/username/Documents/notes.txt

# Case-insensitive name search
$ find /home/username -iname "README*"
/home/username/projects/README.md
/home/username/projects/readme.txt

# Find by type (f=file, d=directory, l=symlink)
$ find /etc -type f -name "*.conf"
/etc/resolv.conf
/etc/sysctl.conf
/etc/ssh/ssh_config

$ find /home/username -type d -name "projects"
/home/username/projects</code></pre></div>

<p>Find can search by <strong>size</strong>, <strong>modification time</strong>, and <strong>permissions</strong> — making it invaluable for system administration and cleanup tasks:</p>

<div class="code-block"><pre><code># Find files larger than 100MB
$ find / -type f -size +100M
/var/log/syslog.1
/home/username/Downloads/ubuntu-22.04.iso

# Find files smaller than 1KB
$ find . -type f -size -1k
./empty.txt

# Find files modified in the last 7 days
$ find /home/username -type f -mtime -7
/home/username/Documents/recent_work.txt
/home/username/.bashrc

# Find files modified in the last 24 hours
$ find . -type f -mtime 0
./today_report.txt

# Find files modified more than 30 days ago
$ find /tmp -type f -mtime +30

# Find files by permissions
$ find /usr/bin -type f -perm /u+s
/usr/bin/sudo
/usr/bin/passwd
/usr/bin/ping

# Find files owned by a specific user
$ find /var -user www-data -type f</code></pre></div>

<p>One of find's most powerful features is the <strong>-exec</strong> option, which lets you execute a command on each file found. The <code>{}</code> placeholder represents each matched file, and <code>\\;</code> terminates the command. You can also use <code>+</code> instead of <code>\\;</code> to pass multiple files to the command at once for better efficiency:</p>

<div class="code-block"><pre><code># Delete all .tmp files (confirm each)
$ find /tmp -name "*.tmp" -type f -exec rm -i {} \\;

# Delete all .tmp files (no confirmation — be careful)
$ find /tmp -name "*.tmp" -type f -delete

# Find and list details of all PDF files
$ find . -name "*.pdf" -type f -exec ls -lh {} \\;
-rw-r--r-- 1 username username 2.5M Jan 10 report.pdf
-rw-r--r-- 1 username username 890K Jan 12 guide.pdf

# Find large log files and compress them
$ find /var/log -name "*.log" -size +10M -exec gzip {} \\;

# Using + for efficiency (passes multiple files to one command)
$ find . -name "*.py" -type f -exec grep "import os" {} +
./main.py:import os
./utils.py:import os.path</code></pre></div>

<p>The <strong>locate</strong> command searches a pre-built database of file paths, making it much faster than find for broad searches. However, the database isn't updated in real time — it's typically updated once daily by the <strong>updatedb</strong> command. This means recently created files may not appear until the database is refreshed:</p>

<div class="code-block"><pre><code># Search for files by name pattern
$ locate notes.txt
/home/username/Documents/notes.txt
/home/username/projects/notes.txt
/usr/share/doc/examples/notes.txt

# Case-insensitive search
$ locate -i readme
/home/username/README.md
/home/username/projects/readme.txt

# Limit the number of results
$ locate -n 5 "*.conf"
/etc/resolv.conf
/etc/sysctl.conf
/etc/ssh/ssh_config
/etc/fstab
/etc/hostname

# Count matching files
$ locate -c "*.py"
1427

# Update the database manually (requires sudo)
$ sudo updatedb</code></pre></div>

<p>The <strong>which</strong> command locates the executable file associated with a command. It searches your PATH directories and tells you exactly which program will run when you type a command. This is essential for debugging when a command doesn't behave as expected — you might be running a different version than you think:</p>

<div class="code-block"><pre><code># Find where a command is located
$ which python3
/usr/bin/python3

$ which ls
/usr/bin/ls

$ which cd
(no output — cd is a shell builtin, not an external command)

# Find all matching executables in PATH
$ which -a python
/usr/bin/python
/usr/local/bin/python</code></pre></div>

<p>The <strong>whereis</strong> command is similar but broader — it searches for the binary, source, and manual page files for a command:</p>

<div class="code-block"><pre><code># Find binary, source, and man pages
$ whereis ls
ls: /usr/bin/ls /usr/share/man/man1/ls.1.gz

$ whereis python3
python3: /usr/bin/python3 /usr/lib/python3 /etc/python3 /usr/share/man/man1/python3.1.gz

# Find only the binary
$ whereis -b ls
ls: /usr/bin/ls

# Find only the man page
$ whereis -m ls
ls: /usr/share/man/man1/ls.1.gz</code></pre></div>

<p>The <strong>type</strong> command, which we've seen before, also helps with finding commands by telling you how the shell would interpret them:</p>

<div class="code-block"><pre><code># Check how a command is resolved
$ type python3
python3 is /usr/bin/python3

$ type ll
ll is aliased to 'ls -la'

$ type cd
cd is a shell builtin</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Combine <code>find</code> with other commands using pipes for powerful workflows. For example: <code>find . -name "*.log" -type f -mtime +30 -exec ls -lh {} \; | awk '{print $5, $9}' | sort -hr</code> finds log files older than 30 days, shows their sizes and names, and sorts by size. Also, use <code>-prune</code> to skip directories: <code>find . -name ".git" -prune -o -name "*.py" -print</code> finds Python files while skipping .git directories.</div>

<div class="important"><strong>⚠️ Important:</strong> Be extremely careful with <code>find ... -exec rm {} \;</code> or <code>find ... -delete</code>. Always run <code>find</code> without the delete action first to verify the results, then add the delete action. A misplaced wildcard or wrong path can delete far more than intended. Consider using <code>-ok</code> instead of <code>-exec</code> to confirm each action: <code>find /tmp -name "*.tmp" -ok rm {} \;</code> prompts for confirmation before each deletion.</div>
`
    }
  ]
};

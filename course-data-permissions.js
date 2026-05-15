var permissionsCourse = {
  id: 'permissions',
  title: 'Permissions',
  subtitle: 'Understand Linux file permissions, ownership, and special permission bits to keep your system secure.',
  icon: '🔒',
  difficulty: 'beginner',
  estimatedTime: '40 min',
  lessons: [
    {
      title: 'File Permissions Overview',
      content: `
<p>Linux is a <strong>multi-user operating system</strong>, which means multiple people can be logged in and working on the same system simultaneously. This architecture is one of Linux's greatest strengths, but it also introduces a critical challenge: how do you ensure that users can only access the files and resources they're supposed to? The answer lies in Linux's <strong>permission system</strong>, a foundational security mechanism that controls who can read, write, and execute every file and directory on the system.</p>

<p>Permissions in Linux exist to enforce <strong>security boundaries</strong> between users and processes. Without a robust permission system, any user could read sensitive configuration files, modify system binaries, or delete another user's data. The permission system ensures that each user has appropriate access — no more and no less — following the principle of least privilege. This is especially important on servers where dozens or even hundreds of users may share the same machine, and on desktop systems where background processes run with different privilege levels.</p>

<p>Linux defines <strong>three types of permissions</strong> that can be granted or denied:</p>
<ul>
<li><strong>Read (r)</strong> — For files, this allows viewing the contents of the file (e.g., using <code>cat</code> or <code>less</code>). For directories, this allows listing the filenames inside the directory (e.g., using <code>ls</code>). Without read permission on a directory, you cannot see what files it contains, even if you know their names.</li>
<li><strong>Write (w)</strong> — For files, this allows modifying or truncating the file's contents. For directories, this allows creating, deleting, or renaming files within the directory. Note that write permission on a directory is very powerful — it allows you to delete files even if you don't have write permission on the files themselves.</li>
<li><strong>Execute (x)</strong> — For files, this allows running the file as a program or script. For directories, this allows entering the directory (using <code>cd</code>) and accessing the metadata of files inside it. Without execute permission on a directory, you cannot <code>cd</code> into it or access any files within it, even if you have read permission on those files.</li>
</ul>

<p>These three permission types are applied across <strong>three categories of users</strong>:</p>
<ul>
<li><strong>Owner (user)</strong> — The user who owns the file. By default, this is the user who created the file. Only one user can be the owner at a time.</li>
<li><strong>Group</strong> — The group that owns the file. Every file belongs to exactly one group. All members of this group receive the group-level permissions.</li>
<li><strong>Others</strong> — Everyone else on the system who is neither the owner nor a member of the owning group.</li>
</ul>

<p>When a user attempts to access a file, Linux checks permissions in a specific order. First, it checks if the user is the <strong>owner</strong> — if so, only the owner permissions apply. If not, it checks whether the user is a member of the file's <strong>group</strong> — if so, only the group permissions apply. If neither, the <strong>others</strong> permissions apply. This means the system uses the <strong>first matching category</strong> and does not combine permissions across categories. For example, if the owner has no write permission but others do, the owner still cannot write because the owner permissions take precedence.</p>

<p>You can view the permissions of files and directories using the <code>ls -l</code> command. The leftmost 10 characters of each line represent the file type and permissions:</p>

<div class="code-block"><pre><code>$ ls -l
total 24
drwxr-xr-x  2 alice developers 4096 Jan 15 10:30 project
-rw-r--r--  1 alice developers  890 Jan 15 09:22 notes.txt
-rwxr-xr-x  1 alice developers  128 Jan 14 16:45 script.sh
-rw-------  1 alice developers  512 Jan 14 11:00 secrets.key</code></pre></div>

<p>Let's break down the first entry: <code>drwxr-xr-x</code>. The first character <code>d</code> indicates this is a directory. The next three characters <code>rwx</code> are the owner's permissions (read, write, execute). The following three <code>r-x</code> are the group's permissions (read and execute, but not write). The last three <code>r-x</code> are the others' permissions (read and execute, but not write).</p>

<p>Understanding the difference between how permissions affect <strong>files versus directories</strong> is critical and is a common source of confusion for beginners. Read on a directory lets you list its contents, write on a directory lets you add or remove files from it, and execute on a directory lets you enter it and access files inside. A directory without execute permission is essentially inaccessible, even if you have read permission — you can list the filenames but cannot access the files themselves or <code>cd</code> into it.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> To access a directory at all, you need execute (x) permission. Without it, you can't <code>cd</code> into the directory or open files inside it, even if you have read permission on those individual files. This is why directories commonly have execute permission enabled for groups and others.</div>

<div class="important"><strong>⚠️ Important:</strong> Write permission on a directory allows a user to delete or rename files within that directory, even if the user does not have write permission on the files themselves. This is because deleting a file modifies the directory (removing the entry), not the file. To prevent unintended deletion in shared directories, use the sticky bit (covered in a later lesson).</div>
`
    },
    {
      title: 'Permission Notation',
      content: `
<p>Linux provides two primary notations for representing file permissions: <strong>symbolic notation</strong> and <strong>octal notation</strong>. Both convey the same information but in different formats. Understanding both is essential because different commands and contexts use different notations, and being able to convert between them mentally is a core Linux administration skill.</p>

<p><strong>Symbolic notation</strong> uses a string of characters to represent permissions. When you run <code>ls -l</code>, the output uses symbolic notation. The permission string is 10 characters long and is divided into four parts:</p>

<ul>
<li>Character 1: File type (<code>-</code> for regular file, <code>d</code> for directory, <code>l</code> for symbolic link, <code>b</code> for block device, <code>c</code> for character device, <code>p</code> for pipe, <code>s</code> for socket)</li>
<li>Characters 2–4: Owner (user) permissions</li>
<li>Characters 5–7: Group permissions</li>
<li>Characters 8–10: Others permissions</li>
</ul>

<p>Each triplet uses <code>r</code>, <code>w</code>, and <code>x</code> to indicate read, write, and execute permissions respectively. A <strong>dash (-)</strong> in any position means that permission is not granted. For example:</p>

<div class="code-block"><pre><code>-rwxr-xr-x  →  Regular file, owner has rwx, group has r-x, others have r-x
drw-r-----  →  Directory, owner has rw-, group has r--, others have ---
-r--r--r--  →  Regular file, everyone has read-only access
-rwx------  →  Regular file, only the owner has full access</code></pre></div>

<p><strong>Octal notation</strong> (also called numeric or absolute notation) represents each permission triplet as a single digit from 0 to 7. Each permission type has a numeric value: <strong>read (r) = 4</strong>, <strong>write (w) = 2</strong>, <strong>execute (x) = 1</strong>. The octal digit for each category is the sum of the granted permissions:</p>

<div class="code-block"><pre><code>Permission   Octal Value
---              0       (0 + 0 + 0)
--x              1       (0 + 0 + 1)
-w-              2       (0 + 2 + 0)
-wx              3       (0 + 2 + 1)
r--              4       (4 + 0 + 0)
r-x              5       (4 + 0 + 1)
rw-              6       (4 + 2 + 0)
rwx              7       (4 + 2 + 1)</code></pre></div>

<p>Three octal digits are combined to represent the owner, group, and others permissions. For example, <code>755</code> means the owner has <code>rwx</code> (7), the group has <code>r-x</code> (5), and others have <code>r-x</code> (5). This is one of the most common permission patterns for executable files and directories.</p>

<div class="code-block"><pre><code># Converting between symbolic and octal:
Symbolic          Octal     Calculation
rwxr-xr-x    →    755      (4+2+1, 4+0+1, 4+0+1)
rw-r--r--    →    644      (4+2+0, 4+0+0, 4+0+0)
rwx------    →    700      (4+2+1, 0+0+0, 0+0+0)
rw-------    →    600      (4+2+0, 0+0+0, 0+0+0)
rwxrwxrwx    →    777      (4+2+1, 4+2+1, 4+2+1)</code></pre></div>

<p>Here are the <strong>most common permission patterns</strong> you'll encounter in practice:</p>

<div class="code-block"><pre><code>755 (rwxr-xr-x) — Executables and directories: owner can do everything,
                   others can read and execute/enter. This is the default
                   for directories and programs.

644 (rw-r--r--) — Regular files: owner can read and write, others can
                   only read. This is the default for new files.

777 (rwxrwxrwx) — Wide open: everyone has full access. Avoid this unless
                   you have a very specific reason (like a shared /tmp).

700 (rwx------) — Private directory/file: only the owner can access.
                   Used for home directories and personal scripts.

600 (rw-------) — Private file: only the owner can read and write.
                   Used for SSH keys, configuration files with passwords,
                   and other sensitive data.</code></pre></div>

<p>Let's see some practical examples of reading permissions from real files:</p>

<div class="code-block"><pre><code>$ ls -l /etc/passwd /etc/shadow /home
-rw-r--r-- 1 root root  2847 Jan 15 08:00 /etc/passwd
-rw-r----- 1 root shadow 1492 Jan 15 08:00 /etc/shadow
drwxr-xr-x 5 root root  4096 Jan 14 12:00 /home

# /etc/passwd (644): everyone can read user info
# /etc/shadow (640): only root and shadow group can read password hashes
# /home (755): everyone can enter and list home directories</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> A quick way to mentally convert symbolic to octal: read the three characters of each group and add 4 for r, 2 for w, 1 for x. For <code>rwxr-xr-x</code>: rwx=4+2+1=7, r-x=4+0+1=5, r-x=4+0+1=5 → 755. With practice, you'll recognize common patterns instantly.</div>

<div class="important"><strong>⚠️ Important:</strong> Never use <code>777</code> permissions on sensitive files or directories. It grants full access to every user on the system, which is a major security risk. Always use the most restrictive permissions that still allow your application or users to function correctly. If you find yourself reaching for 777, there's almost always a better solution.</div>
`
    },
    {
      title: 'chmod',
      content: `
<p>The <strong>chmod</strong> (change mode) command is the primary tool for modifying file and directory permissions in Linux. It allows you to grant or revoke read, write, and execute permissions for the owner, group, and others. <code>chmod</code> supports two modes of operation: <strong>symbolic mode</strong>, which uses letters to specify changes, and <strong>octal mode</strong>, which uses numeric codes to set permissions absolutely.</p>

<p><strong>Symbolic mode</strong> lets you modify permissions relative to their current state. The syntax uses a combination of <strong>who</strong>, <strong>operator</strong>, and <strong>permission</strong>:</p>
<ul>
<li><strong>Who</strong>: <code>u</code> (user/owner), <code>g</code> (group), <code>o</code> (others), <code>a</code> (all — equivalent to ugo)</li>
<li><strong>Operator</strong>: <code>+</code> (add permission), <code>-</code> (remove permission), <code>=</code> (set exact permission)</li>
<li><strong>Permission</strong>: <code>r</code> (read), <code>w</code> (write), <code>x</code> (execute)</li>
</ul>

<div class="code-block"><pre><code># Add execute permission for the owner
$ chmod u+x script.sh

# Remove write permission for group and others
$ chmod go-w notes.txt

# Set exact permissions for others (read only)
$ chmod o=r config.yaml

# Add execute permission for everyone
$ chmod a+x deploy.sh

# Combine multiple changes in one command
$ chmod u+rwx,g+rx,o+rx myapp

# Add read and execute for group, remove write for others
$ chmod g+rx,o-w report.txt</code></pre></div>

<p>The <code>=</code> operator sets permissions exactly, removing any permissions not specified. This is useful when you want to ensure precise control rather than toggling individual bits:</p>

<div class="code-block"><pre><code># Set owner to rwx, group to r-x, others to ---
$ chmod u=rwx,g=rx,o= private_data/

# Set everyone to read-only
$ chmod a=r readme.md

# Set owner to rw-, group to r--, others to ---
$ chmod u=rw,g=r,o= secret.conf</code></pre></div>

<p><strong>Octal mode</strong> sets permissions absolutely using three-digit octal numbers. Unlike symbolic mode, octal mode replaces all permissions at once — there's no adding or removing, just setting:</p>

<div class="code-block"><pre><code># Set permissions to 755 (rwxr-xr-x) — common for directories and scripts
$ chmod 755 myapp/

# Set permissions to 644 (rw-r--r--) — common for regular files
$ chmod 644 document.txt

# Set permissions to 700 (rwx------) — private directory
$ chmod 700 ~/.ssh/

# Set permissions to 600 (rw-------) — private file
$ chmod 600 ~/.ssh/id_rsa</code></pre></div>

<p>The <strong>-R</strong> (recursive) option applies permission changes to a directory and all of its contents, including subdirectories and files. Use this with caution, especially with octal mode, because files and directories typically need different permissions (files usually don't need the execute bit, but directories always do):</p>

<div class="code-block"><pre><code># Recursively set directories to 755 and files to 644
# Using chmod -R directly with octal is often too blunt:

# This sets EVERYTHING to 755 — usually not what you want
$ chmod -R 755 project/    # ⚠️ Files will also get execute bit

# Better approach: use find to differentiate files and directories
$ find project/ -type d -exec chmod 755 {} \;
$ find project/ -type f -exec chmod 644 {} \;

# Or use X in symbolic mode to set execute only on directories
# and files that already have execute permission
$ chmod -R a=rX project/</code></pre></div>

<p>The <strong>--reference</strong> option lets you set permissions based on another file, which is handy when you want consistent permissions across multiple files:</p>

<div class="code-block"><pre><code># Set permissions of newfile.txt to match reference.txt
$ chmod --reference=reference.txt newfile.txt

# Apply the same permissions to multiple files
$ chmod --reference=template.conf server1.conf server2.conf server3.conf</code></pre></div>

<p>You can also combine <code>chmod</code> with <code>find</code> for more sophisticated permission management:</p>

<div class="code-block"><pre><code># Make all shell scripts executable
$ find . -name "*.sh" -exec chmod +x {} \;

# Remove write permission from all files in /etc that are world-writable
$ find /etc -perm -o+w -type f -exec chmod o-w {} \;

# Fix permissions on all directories under a web root
$ find /var/www -type d -exec chmod 755 {} \;
$ find /var/www -type f -exec chmod 644 {} \;</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use the capital <code>X</code> permission in symbolic mode instead of lowercase <code>x</code> when working recursively. <code>X</code> sets execute permission only on directories and on files that already have at least one execute bit set. This prevents accidentally making regular files executable: <code>chmod -R a+X directory/</code></div>

<div class="important"><strong>⚠️ Important:</strong> Be extremely careful with <code>chmod -R</code> using octal mode. Setting all files and directories to the same octal value (like 755) will add execute permissions to data files that shouldn't be executable, which is both a security risk and a potential source of problems. Always prefer using <code>find</code> with <code>-type f</code> and <code>-type d</code> to set appropriate permissions separately.</div>
`
    },
    {
      title: 'chown and chgrp',
      content: `
<p>While <code>chmod</code> controls <em>what</em> can be done with a file (the permissions), <strong>chown</strong> and <strong>chgrp</strong> control <em>who</em> can do it (the ownership). Every file and directory in Linux has an owning user (owner) and an owning group. These ownership attributes determine which set of permissions apply when a user accesses the file. Understanding how to change ownership is essential for system administration, shared project management, and security.</p>

<p>The <strong>chown</strong> (change owner) command changes the user and/or group that owns a file. The basic syntax is:</p>

<div class="code-block"><pre><code># Change both owner and group
$ chown user:group filename

# Change only the owner
$ chown user filename

# Change only the group (using a colon prefix)
$ chown :group filename</code></pre></div>

<p>Here are practical examples of using <code>chown</code>:</p>

<div class="code-block"><pre><code># Change the owner of a file to alice
$ chown alice report.txt

# Change both owner and group
$ chown alice:developers project/

# Change only the group (equivalent to chgrp)
$ chown :developers project/

# Verify the change
$ ls -l report.txt
-rw-r--r-- 1 alice developers 890 Jan 15 09:22 report.txt</code></pre></div>

<p>The <strong>chgrp</strong> (change group) command is a dedicated tool for changing only the group ownership. It's functionally equivalent to <code>chown :group</code>, but some administrators prefer it for clarity when only the group needs to change:</p>

<div class="code-block"><pre><code># Change the group of a file
$ chgrp developers project/

# Verify the change
$ ls -l project/
drwxr-xr-x 2 bob developers 4096 Jan 15 10:30 project/

# Change group of multiple files
$ chgrp developers file1.txt file2.txt file3.txt</code></pre></div>

<p>Both <code>chown</code> and <code>chgrp</code> support the <strong>-R</strong> (recursive) option for applying changes to directories and all their contents:</p>

<div class="code-block"><pre><code># Recursively change ownership of a directory tree
$ chown -R alice:developers /srv/webapp/

# Recursively change only the group
$ chgrp -R developers /srv/shared/

# Verify recursive changes
$ ls -lR /srv/webapp/
/srv/webapp/:
total 8
drwxr-xr-x 2 alice developers 4096 Jan 15 10:30 css
drwxr-xr-x 2 alice developers 4096 Jan 15 10:30 js
-rw-r--r-- 1 alice developers  512 Jan 15 10:30 index.html</code></pre></div>

<p>A critical rule of Linux ownership is that <strong>only the root user can change the owner of a file</strong>. A regular user cannot give away their files to another user. This restriction exists for security reasons — without it, a user could create a file with hostile content, change its owner to another user (or root), and potentially exploit that relationship. However, a regular user <strong>can</strong> change the group of a file they own, but only to a group of which they are a member:</p>

<div class="code-block"><pre><code># As a regular user (alice), trying to change owner fails
$ chown bob myfile.txt
chown: changing ownership of 'myfile.txt': Operation not permitted

# But alice can change the group if she's a member
$ groups alice
alice : alice developers docker

$ chgrp developers myfile.txt   # ✅ alice is a member of developers
$ chgrp docker myfile.txt       # ✅ alice is a member of docker
$ chgrp root myfile.txt         # ❌ alice is not a member of root
chgrp: changing group of 'myfile.txt': Operation not permitted

# Root can change ownership to anyone
# sudo chown bob:users myfile.txt    # ✅ Works for root</code></pre></div>

<p>Common scenarios where you'll need to change ownership include:</p>

<div class="code-block"><pre><code># Setting up a web server: files should be owned by the web server user
$ sudo chown -R www-data:www-data /var/www/html/

# Setting up a shared project directory
$ sudo chown -R alice:developers /srv/project/

# Fixing ownership after copying files as root
$ sudo chown -R alice:alice /home/alice/

# Preparing SSH directory (must be owned by the user)
$ sudo chown -R alice:alice /home/alice/.ssh/
$ chmod 700 /home/alice/.ssh/
$ chmod 600 /home/alice/.ssh/authorized_keys</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> When copying files as root (e.g., with <code>sudo cp</code>), the copied files will be owned by root. Always remember to <code>chown</code> them back to the appropriate user afterward. A common pattern is <code>sudo chown -R user:user /home/user/copied_directory/</code>.</div>

<div class="important"><strong>⚠️ Important:</strong> Only root can change file ownership. If a regular user needs to change ownership, they must use <code>sudo</code>. This is a fundamental security boundary — it prevents users from covering their tracks by making files appear to belong to someone else, or from gaining unauthorized access by assigning themselves ownership of protected files.</div>
`
    },
    {
      title: 'umask',
      content: `
<p>The <strong>umask</strong> (user file creation mode mask) controls the default permissions assigned to newly created files and directories. When you create a file or directory, the system doesn't just assign permissions randomly — it applies a base set of permissions and then subtracts the umask value to determine the final permissions. Understanding umask is essential for ensuring that files are created with secure default permissions, preventing accidental exposure of sensitive data.</p>

<p>Here's how umask works conceptually. When a new file is created, the system starts with a <strong>base permission value</strong> and then subtracts the umask. The base values are:</p>
<ul>
<li><strong>666 (rw-rw-rw-)</strong> for regular files — execute is not set by default because most files are not programs</li>
<li><strong>777 (rwxrwxrwx)</strong> for directories — execute is included by default because you need it to enter directories</li>
</ul>

<p>The umask is then subtracted from these base values to produce the final permissions:</p>

<div class="code-block"><pre><code># With a umask of 0022 (the most common default):
# Files:    666 - 022 = 644 (rw-r--r--)
# Dirs:     777 - 022 = 755 (rwxr-xr-x)

# With a umask of 0002 (common for shared group environments):
# Files:    666 - 002 = 664 (rw-rw-r--)
# Dirs:     777 - 002 = 775 (rwxrwxr-x)

# With a umask of 0077 (more restrictive):
# Files:    666 - 077 = 600 (rw-------)
# Dirs:     777 - 077 = 700 (rwx------)</code></pre></div>

<p>Technically, the umask doesn't subtract in the mathematical sense — it uses a bitwise AND with the complement. This means that the umask can only <em>remove</em> permissions, never add them. A bit set in the umask ensures that the corresponding permission will be cleared in the final result. This is why execute permission is never set on new files regardless of the umask — the base value of 666 doesn't include execute.</p>

<p>You can view your current umask by simply typing <code>umask</code>:</p>

<div class="code-block"><pre><code>$ umask
0022

# For a more readable symbolic output:
$ umask -S
u=rwx,g=rx,o=rx</code></pre></div>

<p>To set the umask for the current session, provide the octal value:</p>

<div class="code-block"><pre><code># Set a more restrictive umask (private files only)
$ umask 0077

# Now new files will be created with 600 (rw-------)
# New directories will be created with 700 (rwx------)
$ touch newfile.txt
$ mkdir newdir
$ ls -l
total 4
drwx------ 2 alice alice 4096 Jan 15 11:00 newdir
-rw------- 1 alice alice    0 Jan 15 11:00 newfile.txt

# Set a shared-group umask
$ umask 0002
$ touch sharedfile.txt
$ mkdir shareddir
$ ls -l
total 4
drwxrwxr-x 2 alice alice 4096 Jan 15 11:01 shareddir
-rw-rw-r-- 1 alice alice    0 Jan 15 11:01 sharedfile.txt</code></pre></div>

<p>To make your umask setting persistent across sessions, add it to your shell configuration file:</p>

<div class="code-block"><pre><code># Add to ~/.bashrc or ~/.zshrc
echo "umask 0022" >> ~/.bashrc

# For a more secure setup on a personal machine:
echo "umask 0077" >> ~/.bashrc

# For a shared development environment:
echo "umask 0002" >> ~/.bashrc</code></pre></div>

<p>Here's a comparison of common umask values and their effects:</p>

<div class="code-block"><pre><code>Umask     File Perms    Dir Perms    Use Case
─────     ──────────    ─────────    ────────
0000      666 rw-rw-rw- 777 rwxrwxrwx  Open (rarely appropriate)
0002      664 rw-rw-r-- 775 rwxrwxr-x  Shared group collaboration
0022      644 rw-r--r-- 755 rwxr-xr-x  Default on most systems
0027      640 rw-r----- 750 rwxr-x---  More restrictive
0077      600 rw------- 700 rwx------  Private (highly secure)</code></pre></div>

<p>Security considerations with umask are important. A <strong>permissive umask</strong> (like 0000) means every new file is world-readable and world-writable, which is almost never acceptable. Even the default 0022 makes files readable by all users on the system. On a multi-user system or a server, consider using a more restrictive umask like 0027 or 0077 to ensure that new files are not accessible to unauthorized users by default.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> If you work in a team where multiple users need to edit files in a shared directory, use <code>umask 0002</code> combined with the SGID bit on the directory. This ensures that new files are group-writable by default and inherit the correct group. This is a common setup for development teams and shared project spaces.</div>

<div class="important"><strong>⚠️ Important:</strong> The umask only affects newly created files — it does not change the permissions of existing files. If you change your umask, only files created after the change will have the new default permissions. To fix permissions on existing files, you need to use <code>chmod</code> explicitly. Also, some programs override the umask and set their own permissions (e.g., <code>ssh</code> enforces 600 on key files regardless of umask).</div>
`
    },
    {
      title: 'Setuid Bit',
      content: `
<p>The <strong>setuid</strong> (set user ID) bit, also known as <strong>SUID</strong>, is a special permission that allows a user to execute a program with the permissions of the file's <strong>owner</strong> rather than with the permissions of the user running the program. When a program with the SUID bit set is executed, the effective user ID of the process becomes the owner of the file, not the user who invoked it. This is a powerful and sometimes dangerous mechanism that Linux uses to solve a fundamental problem: allowing regular users to perform privileged operations in a controlled way.</p>

<p>The classic example of SUID in action is the <code>/usr/bin/passwd</code> command. When you change your password, the <code>passwd</code> command needs to write to <code>/etc/shadow</code>, which is only readable and writable by root. Without SUID, a regular user couldn't update their own password because they can't write to <code>/etc/shadow</code>. With the SUID bit set, when you run <code>passwd</code>, it executes with root's permissions, allowing it to modify the shadow file on your behalf — but only for your own password entry.</p>

<div class="code-block"><pre><code># The passwd command has the SUID bit set (notice the 's' in owner execute position)
$ ls -l /usr/bin/passwd
-rwsr-xr-x 1 root root 68208 Jul 15  2024 /usr/bin/passwd

# The 's' replaces the 'x' in the owner's execute position
# This means: run this program as the owner (root)

# When alice runs passwd, it runs with root's effective UID
$ passwd
Changing password for alice.
Current password:
New password:</code></pre></div>

<p>In symbolic notation, the SUID bit appears as an <code>s</code> in the owner's execute position. If the owner also has execute permission, it shows as lowercase <code>s</code>. If the owner does not have execute permission (which would be unusual), it shows as uppercase <code>S</code>. In octal notation, SUID is represented by the value <strong>4</strong> as a fourth prefix digit: <code>4755</code> means SUID + 755.</p>

<div class="code-block"><pre><code># Setting the SUID bit:
$ chmod u+s myprogram        # Symbolic mode
$ chmod 4755 myprogram       # Octal mode

# Removing the SUID bit:
$ chmod u-s myprogram        # Symbolic mode
$ chmod 0755 myprogram       # Octal mode (removes the 4 prefix)

# The difference between 's' and 'S':
$ chmod u+s script.sh        # If script.sh already has owner execute → shows 's'
$ ls -l script.sh
-rwsr-xr-x 1 alice alice 128 Jan 15 10:00 script.sh

$ chmod u+x,u+s noscript.sh # If owner execute is missing → shows 'S'
$ ls -l noscript.sh
-rwSr--r-- 1 alice alice 128 Jan 15 10:00 noscript.sh</code></pre></div>

<p>Finding SUID files on the system is an important security auditing task. You can use <code>find</code> with the <code>-perm</code> option:</p>

<div class="code-block"><pre><code># Find all files with SUID bit set
$ find / -perm -4000 -type f 2>/dev/null
/usr/bin/passwd
/usr/bin/sudo
/usr/bin/su
/usr/bin/newgrp
/usr/bin/gpasswd
/usr/bin/chsh
/usr/bin/chfn
/usr/bin/mount
/usr/bin/umount
/usr/lib/openssh/ssh-keysign

# Find SUID files NOT owned by root (suspicious!)
$ find / -perm -4000 -type f ! -user root 2>/dev/null

# List SUID files with their owners
$ find / -perm -4000 -type f -exec ls -ld {} \; 2>/dev/null</code></pre></div>

<p>The security implications of SUID are significant. A SUID root program runs with full root privileges, so any vulnerability in that program could lead to privilege escalation. Common SUID attacks include:</p>
<ul>
<li><strong>Exploiting vulnerable SUID programs</strong>: Buffer overflows, command injection, or logic errors in SUID root programs can allow an attacker to gain root access.</li>
<li><strong>Shell escapes</strong>: If an editor (like vim or nano) has the SUID bit set, a user can use it to spawn a root shell.</li>
<li><strong>Path manipulation</strong>: If a SUID program calls other programs without using absolute paths, an attacker might trick it into running a malicious program.</li>
<li><strong>Environment variable attacks</strong>: SUID programs that trust environment variables (like <code>PATH</code> or <code>LD_LIBRARY_PATH</code>) can be exploited. Modern systems strip these variables for SUID programs, but custom SUID programs may not.</li>
</ul>

<div class="code-block"><pre><code># NEVER do this — giving a shell or editor SUID root:
$ chmod u+s /bin/bash       # ❌ Extremely dangerous!
$ chmod u+s /usr/bin/vim    # ❌ Anyone can get a root shell!

# If you need to run specific commands as another user, use sudo instead
# Configure /etc/sudoers properly with visudo</code></pre></div>

<p>The SUID bit on <strong>directories</strong> is generally ignored on modern Linux systems. On some Unix variants, it had special meaning, but on Linux, setting SUID on a directory has no effect. If you need shared directory behavior, use the SGID bit instead (covered in the next lesson).</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Regularly audit SUID files on your system, especially those not owned by root. Run <code>find / -perm -4000 -type f ! -user root 2>/dev/null</code> to find any suspicious SUID files. An unexpected SUID binary is often a sign of a compromise — attackers frequently place SUID root shells as backdoors.</div>

<div class="important"><strong>⚠️ Important:</strong> Never set the SUID bit on scripts (bash, Python, Perl, etc.). Most modern Linux systems ignore the SUID bit on interpreted scripts for security reasons — the script's interpreter would need the SUID bit, which would affect all scripts using that interpreter. If you need privilege escalation for a script, use <code>sudo</code> with proper <code>/etc/sudoers</code> configuration instead.</div>
`
    },
    {
      title: 'Setgid Bit',
      content: `
<p>The <strong>setgid</strong> (set group ID) bit, also known as <strong>SGID</strong>, is a special permission that behaves differently depending on whether it's applied to a file or a directory. Like SUID, SGID is a powerful mechanism, but its most common and useful application is on directories, where it solves the problem of managing group ownership in shared workspaces.</p>

<p><strong>SGID on files</strong> works similarly to SUID: when you execute a program with the SGID bit set, the process runs with the <strong>effective group ID</strong> of the file's owning group, rather than the primary group of the user who ran it. This is less commonly needed than SUID, but it's used in specific scenarios where a program needs access to resources owned by a particular group.</p>

<div class="code-block"><pre><code># Example: The wall command may have SGID set
$ ls -l /usr/bin/wall
-rwxr-sr-x 1 root tty 35048 Jul 15  2024 /usr/bin/wall

# The 's' in the group execute position means SGID is set
# When anyone runs wall, it runs with group tty permissions
# This allows it to write to terminals owned by the tty group</code></pre></div>

<p><strong>SGID on directories</strong> is where this permission truly shines. When the SGID bit is set on a directory, any new file or subdirectory created within it will inherit the <strong>group ownership</strong> of the parent directory, rather than the primary group of the user who created it. This is incredibly useful for shared project directories where multiple team members need to collaborate on the same files.</p>

<div class="code-block"><pre><code># Without SGID: new files get the creator's primary group
$ mkdir /srv/project
$ ls -ld /srv/project
drwxr-xr-x 2 root root 4096 Jan 15 10:00 /srv/project

$ sudo chown root:developers /srv/project
$ sudo chmod 775 /srv/project

# Alice (primary group: alice) creates a file
$ touch /srv/project/alice_file.txt
$ ls -l /srv/project/
-rw-r--r-- 1 alice alice 0 Jan 15 10:01 alice_file.txt
# ❌ Group is "alice", not "developers" — other team members can't write!

# Now with SGID set on the directory:
$ sudo chmod g+s /srv/project
$ ls -ld /srv/project
drwxrwsr-x 2 root developers 4096 Jan 15 10:02 /srv/project
#                              ↑ 's' in group execute = SGID is set

# Alice creates another file:
$ touch /srv/project/alice_file2.txt
$ ls -l /srv/project/
-rw-r--r-- 1 alice developers 0 Jan 15 10:03 alice_file2.txt
# ✅ Group is "developers" — team members can now collaborate!</code></pre></div>

<p>In symbolic notation, the SGID bit appears as an <code>s</code> in the group's execute position. Like SUID, lowercase <code>s</code> means the execute bit is also set, while uppercase <code>S</code> means the execute bit is not set (which would be unusual for a functional SGID). In octal notation, SGID is represented by <strong>2</strong> as a fourth prefix digit.</p>

<div class="code-block"><pre><code># Setting SGID:
$ chmod g+s directory/       # Symbolic mode
$ chmod 2775 directory/      # Octal mode (SGID + 775)

# Removing SGID:
$ chmod g-s directory/       # Symbolic mode
$ chmod 0775 directory/      # Octal mode (removes the 2 prefix)

# Setting up a shared project directory with SGID:
$ sudo groupadd developers
$ sudo mkdir /srv/project
$ sudo chown root:developers /srv/project
$ sudo chmod 2775 /srv/project
$ ls -ld /srv/project
drwxrwsr-x 2 root developers 4096 Jan 15 10:00 /srv/project</code></pre></div>

<p>Finding SGID files and directories on the system:</p>

<div class="code-block"><pre><code># Find all files with SGID bit set
$ find / -perm -2000 -type f 2>/dev/null
/usr/bin/wall
/usr/bin/write
/usr/bin/ssh-agent

# Find all directories with SGID bit set
$ find / -perm -2000 -type d 2>/dev/null
/srv/project
/var/local

# Find SGID files not owned by root (security audit)
$ find / -perm -2000 -type f ! -user root 2>/dev/null</code></pre></div>

<p>Here's a practical example of setting up a fully functional shared directory with SGID:</p>

<div class="code-block"><pre><code># Step 1: Create the shared group
$ sudo groupadd projectx

# Step 2: Add users to the group
$ sudo usermod -aG projectx alice
$ sudo usermod -aG projectx bob
$ sudo usermod -aG projectx charlie

# Step 3: Create the shared directory with SGID
$ sudo mkdir /srv/projectx
$ sudo chown root:projectx /srv/projectx
$ sudo chmod 2775 /srv/projectx

# Step 4: Set umask for group collaboration
# Each user should have umask 0002 in their .bashrc
$ echo "umask 0002" >> ~/.bashrc

# Verify the setup
$ ls -ld /srv/projectx
drwxrwsr-x 2 root projectx 4096 Jan 15 10:00 /srv/projectx

# Now any file created by any team member will be group-owned by projectx
# and group-writable (assuming umask 0002)</code></pre></div>

<p><strong>SGID vs SUID comparison</strong>: While both are special permission bits, they serve different purposes. SUID makes a program run as its owner (usually root), which is about <strong>privilege escalation</strong>. SGID on files makes a program run with its group's permissions. SGID on directories ensures <strong>group ownership inheritance</strong>, which is about collaboration. SGID on directories is far more commonly used and is generally safer than SUID because it doesn't grant root-level privileges.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> For shared project directories, combine SGID with <code>umask 0002</code> and appropriate group membership. This trio ensures that: (1) new files inherit the correct group (SGID), (2) new files are group-writable by default (umask 0002), and (3) only authorized users are in the group (group membership). This is the standard pattern for collaborative Linux environments.</div>

<div class="important"><strong>⚠️ Important:</strong> SGID on directories only affects newly created files — it does not retroactively change the group of existing files. If you add SGID to an existing directory, you'll need to manually fix the group ownership of existing files with <code>chgrp -R</code> or <code>chown -R :group</code>. Also, copied files (with <code>cp</code>) may not inherit the SGID group — use <code>cp -p</code> or create new files instead.</div>
`
    },
    {
      title: 'Sticky Bit',
      content: `
<p>The <strong>sticky bit</strong> is the third and final special permission bit in Linux. While SUID and SGID deal with executing programs with elevated privileges, the sticky bit addresses a different problem: <strong>restricted deletion</strong> in shared directories. When the sticky bit is set on a directory, it ensures that only the owner of a file (or root, or the directory's owner) can delete or rename that file — even if other users have write permission on the directory.</p>

<p>The sticky bit has an interesting history. In early Unix systems, the sticky bit was used on executable files to keep the program's text segment in memory (swap space) after execution, so that frequently used programs would load faster. This optimization is no longer relevant on modern systems with virtual memory and fast storage, and the sticky bit on files is now ignored by Linux. However, the sticky bit found a new and vital purpose on directories, where it provides a crucial security feature.</p>

<p>The most famous example of the sticky bit in action is the <code>/tmp</code> directory. This directory is world-writable (permissions 777 or 1733) so that any user can create temporary files there. Without the sticky bit, any user could delete any other user's files in <code>/tmp</code>, which would be a serious security and reliability problem. With the sticky bit set, users can only delete their own files:</p>

<div class="code-block"><pre><code># The /tmp directory has the sticky bit set
$ ls -ld /tmp
drwxrwxrwt 10 root root 4096 Jan 15 10:00 /tmp
#          ↑ 't' in the others execute position = sticky bit is set

# Alice creates a file in /tmp
$ whoami
alice
$ touch /tmp/alice_temp.txt
$ ls -l /tmp/alice_temp.txt
-rw-r--r-- 1 alice alice 0 Jan 15 10:00 /tmp/alice_temp.txt

# Bob can write to /tmp (has write permission) but CANNOT delete Alice's file
$ whoami
bob
$ rm /tmp/alice_temp.txt
rm: remove write-protected regular empty file '/tmp/alice_temp.txt'? y
rm: cannot remove '/tmp/alice_temp.txt': Operation not permitted

# Bob CAN delete his own files
$ touch /tmp/bob_temp.txt
$ rm /tmp/bob_temp.txt
# ✅ Succeeds — bob owns this file</code></pre></div>

<p>In symbolic notation, the sticky bit appears as a <code>t</code> in the others' execute position. Lowercase <code>t</code> means the execute bit is also set (which it almost always is for directories), while uppercase <code>T</code> means the execute bit is not set. In octal notation, the sticky bit is represented by <strong>1</strong> as a fourth prefix digit.</p>

<div class="code-block"><pre><code># Setting the sticky bit:
$ chmod +t shared_dir/        # Symbolic mode
$ chmod 1777 shared_dir/      # Octal mode (sticky + 777)
$ chmod o+t shared_dir/       # Symbolic mode (explicit others)

# Removing the sticky bit:
$ chmod -t shared_dir/        # Symbolic mode
$ chmod 0777 shared_dir/      # Octal mode (removes the 1 prefix)

# The difference between 't' and 'T':
$ chmod +t mydir/             # If mydir has others execute → shows 't'
$ ls -ld mydir/
drwxrwxrwt 2 alice alice 4096 Jan 15 10:00 mydir/

# If others don't have execute permission → shows 'T' (unusual)
$ chmod o-x,+t weirddir/
$ ls -ld weirddir/
drwxrwxrwT 2 alice alice 4096 Jan 15 10:00 weirddir/</code></pre></div>

<p>Finding directories with the sticky bit set:</p>

<div class="code-block"><pre><code># Find all directories with the sticky bit
$ find / -perm -1000 -type d 2>/dev/null
/tmp
/var/tmp
/dev/mqueue

# Find sticky bit directories with their permissions
$ find / -perm -1000 -type d -exec ls -ld {} \; 2>/dev/null
drwxrwxrwt 10 root root 4096 Jan 15 10:00 /tmp
drwxrwxrwt  2 root root 4096 Jan 15 09:00 /var/tmp</code></pre></div>

<p>Here's a complete example of setting up a shared upload directory with the sticky bit:</p>

<div class="code-block"><pre><code># Create a shared upload directory
$ sudo mkdir /srv/uploads

# Set permissions: anyone can write, but only owners can delete
$ sudo chmod 1777 /srv/uploads

# Verify the setup
$ ls -ld /srv/uploads
drwxrwxrwt 2 root root 4096 Jan 15 10:00 /srv/uploads

# Multiple users can create files:
$ sudo -u alice touch /srv/uploads/alice_report.pdf
$ sudo -u bob touch /srv/uploads/bob_data.csv
$ ls -l /srv/uploads/
-rw-r--r-- 1 alice alice 0 Jan 15 10:01 alice_report.pdf
-rw-r--r-- 1 bob   bob   0 Jan 15 10:02 bob_data.csv

# But alice cannot delete bob's file (and vice versa):
$ sudo -u alice rm /srv/uploads/bob_data.csv
rm: cannot remove '/srv/uploads/bob_data.csv': Operation not permitted</code></pre></div>

<p>You can combine the sticky bit with other special permissions. The full octal notation uses four digits: the first digit is the sum of the special bits (<strong>4</strong>=SUID, <strong>2</strong>=SGID, <strong>1</strong>=sticky), followed by the three regular permission digits:</p>

<div class="code-block"><pre><code># Common combined permission patterns:
1777  →  Sticky + rwxrwxrwx  (like /tmp)
2775  →  SGID + rwxrwxr-x    (shared project directories)
4755  →  SUID + rwxr-xr-x    (programs like passwd)
3775  →  SGID + Sticky + rwxrwxr-x (shared + restricted deletion)
7755  →  SUID + SGID + Sticky + rwxr-xr-x (all three, very rare)</code></pre></div>

<p>When should you use the sticky bit? Any time you have a shared directory where multiple users need to create files but should not be able to delete each other's files. Common use cases include:</p>
<ul>
<li>Temporary directories like <code>/tmp</code> and <code>/var/tmp</code></li>
<li>Shared upload or drop directories</li>
<li>Shared scratch spaces on compute clusters</li>
<li>Any world-writable directory where data protection matters</li>
</ul>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> You can combine the sticky bit with SGID for powerful shared directory setups. A directory with mode <code>3775</code> (SGID + sticky + 775) means: new files inherit the group (SGID), only owners can delete their own files (sticky), and group members have full access. This is an excellent setup for shared team directories where you want both collaboration and protection.</div>

<div class="important"><strong>⚠️ Important:</strong> The sticky bit only restricts deletion and renaming of files — it does not prevent users from modifying the <em>contents</em> of files they can write to. If a file in a sticky directory has world-writable permissions (like 666), anyone can still overwrite its contents even though they can't delete it. Always combine the sticky bit with appropriate file-level permissions for complete protection.</div>
`
    }
  ]
};

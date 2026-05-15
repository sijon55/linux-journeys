var userManagementCourse = {
  id: 'user-management',
  title: 'User Management',
  subtitle: 'Learn how to create, manage, and secure user accounts and groups on a Linux system.',
  icon: '👤',
  difficulty: 'beginner',
  estimatedTime: '30 min',
  lessons: [
    {
      title: 'The Root User',
      content: `
<p>In Linux and other Unix-like operating systems, the <strong>root user</strong> is the most powerful account on the system. Also known as the <strong>superuser</strong>, root has a User ID (UID) of <strong>0</strong>, which the kernel treats as an all-powerful identity that bypasses nearly all permission checks. The root user can read, write, and delete any file on the system, regardless of file ownership or permissions. Root can also kill any process, mount and unmount filesystems, change network configurations, and modify system-critical files in <strong>/etc</strong>. Essentially, root has unrestricted access to everything on the machine.</p>

<p>Why does root exist? The answer lies in system administration. Every Linux system needs an administrative account that can perform tasks ordinary users cannot: installing software system-wide, managing user accounts, configuring services, updating the kernel, and repairing filesystems. Without a superuser, there would be no way to perform these essential operations. The root account is created automatically during system installation and serves as the ultimate authority on the system. On many systems, you can switch to the root user with the <strong>su</strong> (switch user) command, or you can execute individual commands with root privileges using <strong>sudo</strong>.</p>

<p>However, running as root is extremely dangerous. A single typo or malicious command executed as root can destroy your entire system. For example, <code>rm -rf /</code> run as root would delete every file on the system, including critical system files. Even well-intentioned commands can cause catastrophic damage — a misconfigured firewall rule, an accidental overwrite of <code>/etc/passwd</code>, or a poorly written script that modifies the wrong files. This is why security professionals strongly advocate for the <strong>principle of least privilege</strong>: you should only use the minimum level of access necessary to accomplish a task. If you only need to edit one configuration file, you don't need full root access to the entire system.</p>

<p>The <strong>su</strong> command allows you to switch to the root user (or any other user) by providing the target user's password. When you run <code>su</code> without arguments, it defaults to switching to root. Running <code>su -</code> starts a full login shell as root, loading root's environment variables and working directory. This gives you a complete root session, which is convenient but risky — every command you type will run with root privileges until you exit. The <strong>sudo</strong> command offers a safer alternative by allowing you to execute a single command with root privileges using your own password. This limits your exposure and provides an audit trail of which user ran which privileged command.</p>

<div class="code-block"><pre><code># Switch to root user (requires root password)
$ su -
Password:
root@server:~# whoami
root

# Execute a single command as root using sudo
$ sudo cat /etc/shadow
[sudo] password for alice:
root:$6$abc123...:19000:0:99999:7:::
...</code></pre></div>

<p>The sudo system is configured through the <strong>/etc/sudoers</strong> file, which defines who can run what commands as which users. This file should <strong>never</strong> be edited directly with a regular text editor. Instead, always use the <strong>visudo</strong> command, which opens the sudoers file in a safe manner, checks for syntax errors before saving, and prevents multiple simultaneous edits that could corrupt the file. The sudoers file supports granular control: you can allow specific users or groups to run only specific commands, require no password for certain operations, or restrict sudo access by hostname. This fine-grained control makes sudo the preferred method for privilege escalation on modern Linux systems.</p>

<div class="code-block"><pre><code># View the sudoers file safely
$ sudo visudo

# Common sudoers entries:
# Allow members of group sudo to execute any command
%sudo   ALL=(ALL:ALL) ALL

# Allow user alice to run any command without a password
alice   ALL=(ALL) NOPASSWD: ALL

# Allow user bob to only run apt commands
bob     ALL=(ALL) /usr/bin/apt</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Always prefer sudo over su for daily administration tasks. Sudo provides accountability (every command is logged), limits risk (you only elevate for the specific command needed), and doesn't require sharing the root password. Many modern Linux distributions even disable the root account by default, requiring sudo for all administrative tasks.</div>

<div class="important"><strong>⚠️ Important:</strong> Never edit /etc/sudoers with a regular text editor like nano or vim directly. A syntax error in this file can lock you out of sudo access entirely, potentially making it impossible to perform administrative tasks. Always use <code>visudo</code>, which validates the file before saving and will warn you about errors.</div>
`
    },
    {
      title: 'Creating Users',
      content: `
<p>Creating and managing user accounts is one of the most fundamental tasks for a Linux system administrator. Linux provides several commands for this purpose, with <strong>useradd</strong> and <strong>adduser</strong> being the two primary tools for creating new accounts. The <strong>useradd</strong> command is the standard low-level utility available on all Linux distributions. It creates a new user account by adding an entry to <code>/etc/passwd</code>, optionally creating a home directory, and setting up default configuration. Because useradd is a low-level command, it requires you to specify options explicitly for anything beyond the most basic user creation.</p>

<p>The <strong>useradd</strong> command supports a wide range of options. The <strong>-m</strong> option creates the user's home directory (typically <code>/home/username</code>), copying files from <code>/etc/skel</code> as a template. The <strong>-d</strong> option lets you specify a custom home directory path. The <strong>-s</strong> option sets the user's default login shell (such as <code>/bin/bash</code> or <code>/bin/zsh</code>). The <strong>-g</strong> option specifies the user's primary group by name or GID, while <strong>-G</strong> adds the user to one or more supplementary groups. The <strong>-c</strong> option adds a comment field (GECOS), typically used for the user's full name or description. These options give you fine-grained control over how the account is set up.</p>

<div class="code-block"><pre><code># Create a user with home directory and default shell
$ sudo useradd -m -s /bin/bash charlie

# Create a user with full options
$ sudo useradd -m -d /home/developers/alice -s /bin/zsh -g developers -G docker,sudo -c "Alice Smith, Engineering Team" alice

# Create a system user (no home directory, no login shell)
$ sudo useradd -r -s /usr/sbin/nologin nginx

# Verify the user was created
$ id alice
uid=1002(alice) gid=1003(developers) groups=1003(developers),998(docker),27(sudo)</code></pre></div>

<p>On Debian and Ubuntu systems, the <strong>adduser</strong> command provides a more user-friendly, interactive alternative to useradd. Adduser is a Perl script that wraps useradd and prompts you for information like the user's full name and password interactively. It also automatically creates the home directory, copies skeleton files, and sets up the user with sensible defaults. While adduser is convenient, it is <strong>Debian-specific</strong> and not available on all distributions. On Red Hat, Fedora, CentOS, and Arch Linux, adduser is typically just a symbolic link to useradd. For portability and scripting, always use useradd with explicit options.</p>

<div class="code-block"><pre><code># Interactive user creation with adduser (Debian/Ubuntu)
$ sudo adduser bob
Adding user 'bob' ...
Adding new group 'bob' (1004) ...
Adding new user 'bob' (1004) with group 'bob' ...
Creating home directory '/home/bob' ...
Copying files from '/etc/skel' ...
New password:
Retype new password:
passwd: password updated successfully
Changing the user information for bob
Enter the new value, or press ENTER for the default
        Full Name []: Bob Johnson
        Room Number []:
        Work Phone []:
        Home Phone []:
        Other []:
Is the information correct? [Y/n] Y</code></pre></div>

<p>After creating a user, you need to set their password using the <strong>passwd</strong> command. This is especially important when using useradd (as opposed to adduser), because useradd does not prompt for a password by default. Without a password, the account exists but the user cannot log in. The passwd command updates the password in <code>/etc/shadow</code> and applies any password policies defined in the system configuration. As root, you can set or change any user's password. Regular users can only change their own password and must provide their current password first.</p>

<div class="code-block"><pre><code># Set a password for a new user
$ sudo passwd charlie
New password:
Retype new password:
passwd: password updated successfully

# Force a user to change their password on next login
$ sudo passwd -e charlie
passwd: password expiry information changed.

# Lock a user account
$ sudo passwd -l charlie
passwd: password expiry information changed.

# Unlock a user account
$ sudo passwd -u charlie
passwd: password expiry information changed.</code></pre></div>

<p>To remove a user, use the <strong>userdel</strong> command. By default, userdel removes the user entry from <code>/etc/passwd</code> and <code>/etc/shadow</code> but leaves the user's home directory intact. The <strong>-r</strong> option removes the home directory and mail spool along with the account. Be cautious when using <strong>-r</strong> — once the home directory is deleted, the data is gone. To modify an existing user's account, use <strong>usermod</strong>. The <strong>-aG</strong> option appends the user to supplementary groups without removing them from existing groups (the <strong>-a</strong> flag is critical — without it, <strong>-G</strong> would replace all supplementary groups). You can also change the user's shell with <strong>-s</strong>, home directory with <strong>-d</strong> (use <strong>-m</strong> alongside to move existing files), and other properties.</p>

<div class="code-block"><pre><code># Remove a user but keep their home directory
$ sudo userdel charlie

# Remove a user and their home directory
$ sudo userdel -r bob

# Add user alice to the docker group (append mode)
$ sudo usermod -aG docker alice

# Change a user's login shell
$ sudo usermod -s /bin/zsh alice

# Change a user's home directory and move files
$ sudo usermod -d /home/newhome/alice -m alice

# Add a comment/GECOS field
$ sudo usermod -c "Alice Smith - Senior Developer" alice</code></pre></div>

<p>Default settings for new users are defined in two important configuration files. The <strong>/etc/default/useradd</strong> file contains default values used by useradd, such as the default shell, home directory base path, and whether to create home directories. You can view and modify these defaults with <code>useradd -D</code>. The <strong>/etc/login.defs</strong> file controls broader login and password policies, including UID/GID ranges for new users, password aging rules, umask settings for home directories, and encryption methods for passwords. Understanding these files helps you ensure consistent user account configuration across your system.</p>

<div class="code-block"><pre><code># View default useradd settings
$ useradd -D
GROUP=100
HOME=/home
INACTIVE=-1
EXPIRE=
SHELL=/bin/sh
SKEL=/etc/skel
CREATE_MAIL_SPOOL=yes

# Change the default shell for new users
$ sudo useradd -D -s /bin/bash

# Key settings in /etc/login.defs
$ grep -E "^[A-Z]" /etc/login.defs
MAIL_DIR        /var/mail
PASS_MAX_DAYS   99999
PASS_MIN_DAYS   0
PASS_MIN_LEN    5
PASS_WARN_AGE   7
UID_MIN         1000
UID_MAX         60000
GID_MIN         1000
GID_MAX         60000
LOGIN_RETRIES   5
LOGIN_TIMEOUT   60
UMASK           022
USERGROUPS_ENAB yes</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> When adding a user to supplementary groups with usermod, always use the <strong>-aG</strong> option together. If you use <strong>-G</strong> alone without <strong>-a</strong>, it will replace all existing supplementary group memberships with only the new group(s) you specify, potentially removing the user from important groups like sudo or docker.</div>

<div class="important"><strong>⚠️ Important:</strong> Before deleting a user with <code>userdel -r</code>, always verify that no running processes are owned by that user and that no critical data exists in their home directory. Check with <code>ps -u username</code> and consider backing up the home directory before removal.</div>
`
    },
    {
      title: '/etc/passwd',
      content: `
<p>The <strong>/etc/passwd</strong> file is one of the most important configuration files on a Linux system. It stores essential information about every user account on the machine. Despite its name, the passwd file no longer contains actual passwords — that responsibility was moved to <code>/etc/shadow</code> for security reasons. Instead, /etc/passwd stores user identification information that must be readable by all users and processes on the system. Every time a user logs in or a process needs to resolve a UID to a username, the system consults this file. Because of its critical role, /etc/passwd must be world-readable, which is precisely why passwords were moved to the more restricted /etc/shadow file.</p>

<p>Each line in /etc/passwd represents a single user account, with fields separated by colons (<strong>:</strong>). The format is: <strong>username:x:UID:GID:GECOS:home:shell</strong>. Let's examine each field in detail. The <strong>username</strong> field is the human-readable login name, typically lowercase letters, digits, underscores, and hyphens. The <strong>x</strong> field is a placeholder that indicates the encrypted password is stored in /etc/shadow (in older systems, the actual encrypted password was here, which was a major security vulnerability). The <strong>UID</strong> (User ID) is the numeric identifier the kernel uses internally — it's what the system actually uses for permission checks. The <strong>GID</strong> (Group ID) specifies the user's primary group. The <strong>GECOS</strong> field (named after the General Electric Comprehensive Operating System) contains optional information like the user's full name, office location, and phone numbers. The <strong>home</strong> field specifies the absolute path to the user's home directory. Finally, the <strong>shell</strong> field indicates the program that runs when the user logs in, typically an interactive shell like /bin/bash.</p>

<div class="code-block"><pre><code># View the /etc/passwd file
$ cat /etc/passwd
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
sshd:x:105:65534::/run/sshd:/usr/sbin/nologin
alice:x:1000:1000:Alice Smith,,,:/home/alice:/bin/bash
bob:x:1001:1001:Bob Johnson,Engineering,555-1234,:/home/bob:/bin/zsh</code></pre></div>

<p>The <strong>UID</strong> field is particularly important because the kernel uses it — not the username — to determine permissions and ownership. UID ranges follow a convention across most Linux distributions. <strong>UID 0</strong> is always reserved for the root user and grants unrestricted system access. UIDs from <strong>1 to 999</strong> (or 1 to 499 on older systems) are reserved for system accounts — these are accounts used by services and daemons like www-data, nginx, mysql, and sshd. System accounts typically have a nologin shell and no regular home directory, since they're not meant for interactive logins. UIDs from <strong>1000 and above</strong> are assigned to regular user accounts created by administrators. The exact ranges are configurable in <code>/etc/login.defs</code> with the UID_MIN and UID_MAX settings.</p>

<div class="code-block"><pre><code># Find all regular users (UID >= 1000)
$ awk -F: '$3 >= 1000 && $3 != 65534 {print $1, $3}' /etc/passwd
alice 1000
bob 1001
charlie 1002

# Find all system users (UID < 1000)
$ awk -F: '$3 < 1000 && $3 != 0 {print $1, $3}' /etc/passwd
daemon 1
bin 2
sys 3
sync 4
games 5
...

# Check a specific user's entry
$ grep alice /etc/passwd
alice:x:1000:1000:Alice Smith,,,:/home/alice:/bin/bash</code></pre></div>

<p>The <strong>shell</strong> field determines what program runs when a user logs in. For regular interactive users, this is typically <code>/bin/bash</code>, <code>/bin/zsh</code>, or another interactive shell. However, for system accounts and service users, this field is usually set to <code>/usr/sbin/nologin</code> or <code>/bin/false</code>. The <strong>nologin</strong> shell politely refuses login attempts and displays a message, while <code>/bin/false</code> simply exits immediately. Both effectively prevent interactive logins, which is essential for security — service accounts like www-data or mysql should never allow shell access. If a regular user's shell is set to nologin, they will not be able to log in interactively, even with a valid password.</p>

<div class="code-block"><pre><code># What happens when a nologin user tries to log in
$ su - daemon
This account is currently not available.

# Set a user's shell to nologin (disable interactive login)
$ sudo usermod -s /usr/sbin/nologin tempuser

# Check which users have login shells
$ grep -E '/bash$|/zsh$|/sh$' /etc/passwd
root:x:0:0:root:/root:/bin/bash
alice:x:1000:1000:Alice Smith,,,:/home/alice:/bin/bash
bob:x:1001:1001:Bob Johnson,Engineering,:/home/bob:/bin/zsh</code></pre></div>

<p>The <strong>GECOS</strong> field is a comma-separated list that can contain the user's full name, office room number, office phone, home phone, and other contact information. While it's optional and often left empty, it can be useful for documenting who owns an account. The GECOS information is displayed by commands like <code>finger</code> and <code>chfn</code> (change finger information). In practice, the most common use is simply storing the user's full name as the first entry. When you use <code>useradd -c "Full Name"</code> or answer the Full Name prompt in <code>adduser</code>, this information goes into the GECOS field.</p>

<div class="code-block"><pre><code># View the GECOS field specifically
$ cut -d: -f1,5 /etc/passwd
root:root
daemon:daemon
alice:Alice Smith
bob:Bob Johnson,Engineering,555-1234

# Modify GECOS information
$ sudo usermod -c "Alice Smith,DevOps,555-9876,555-4321" alice

# The 'getent' command can also be used to query passwd entries
$ getent passwd alice
alice:x:1000:1000:Alice Smith,DevOps,555-9876,555-4321:/home/alice:/bin/bash</code></pre></div>

<p>Understanding /etc/passwd is essential for troubleshooting user-related issues. If a user cannot log in, checking their entry in /etc/passwd can reveal problems: an incorrect shell, a missing home directory, or a misconfigured UID. The file is also used by many system utilities and applications to map between UIDs and usernames, making it a cornerstone of Linux identity management.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use the <code>getent passwd</code> command instead of <code>cat /etc/passwd</code> when looking up user information. The getent command works with all naming services configured in <code>/etc/nsswitch.conf</code>, including LDAP, NIS, and other directory services. This means it will find users from network-based authentication sources that won't appear in the local /etc/passwd file.</div>

<div class="important"><strong>⚠️ Important:</strong> Never directly edit /etc/passwd with a text editor while users are logged in or services are running. Use commands like useradd, usermod, and userdel instead. If you must edit it manually, use <code>vipw</code>, which locks the file and performs consistency checks, just like visudo does for the sudoers file.</div>
`
    },
    {
      title: '/etc/shadow',
      content: `
<p>The <strong>/etc/shadow</strong> file was introduced to address a critical security flaw in the traditional Unix user authentication system. In older Unix systems, encrypted passwords were stored directly in <code>/etc/passwd</code>, which must be world-readable so that programs can map UIDs to usernames. This meant that anyone on the system could read the encrypted passwords and attempt to crack them using dictionary attacks or brute force. The shadow password suite solved this by moving the sensitive password data to <code>/etc/shadow</code>, a file that is only readable by the root user. This simple change dramatically improved system security by preventing regular users from accessing password hashes.</p>

<p>Each line in /etc/shadow corresponds to a user entry in /etc/passwd and contains nine colon-separated fields: <strong>username:encrypted:lastchanged:min:max:warn:inactive:expire:reserved</strong>. The <strong>username</strong> field matches the entry in /etc/passwd. The <strong>encrypted</strong> field contains the hashed password, which includes the hashing algorithm identifier, salt, and hash value all in one string. The <strong>lastchanged</strong> field records the date of the last password change, expressed as the number of days since January 1, 1970 (Unix epoch). The <strong>min</strong> field specifies the minimum number of days between password changes. The <strong>max</strong> field sets the maximum number of days a password is valid. The <strong>warn</strong> field defines how many days before password expiration the user will be warned. The <strong>inactive</strong> field specifies how many days after a password expires before the account is disabled. The <strong>expire</strong> field sets an absolute expiration date for the account. The <strong>reserved</strong> field is currently unused and reserved for future use.</p>

<div class="code-block"><pre><code># View the shadow file (root only)
$ sudo cat /etc/shadow
root:$6$rAnDoMsAlT$hashvaluehere...:19000:0:99999:7:::
daemon:*:19000:0:99999:7:::
alice:$6$abc123salt$9a8b7c6d5e4f3g2h1i...:19550:0:90:7:30::
bob:$y$j9T$salt$hash...:19600:1:60:7:5:2030-01-01:

# Check file permissions
$ ls -l /etc/shadow
-rw-r----- 1 root shadow 1280 Jan 15 10:30 /etc/shadow</code></pre></div>

<p>The <strong>encrypted password</strong> field uses a specific format that encodes the hashing algorithm, salt, and hash. The format begins with a dollar sign identifier: <strong>$1$</strong> indicates MD5 hashing (now considered insecure), <strong>$5$</strong> indicates SHA-256, <strong>$6$</strong> indicates SHA-512, and <strong>$y$</strong> indicates yescrypt, which is the modern default on many recent distributions. After the algorithm identifier comes the salt (a random string that ensures identical passwords produce different hashes), followed by the actual hash value. The salt is crucial for security — without it, two users with the same password would have identical hashes, making it easy to identify common passwords. Special values in this field include <strong>*</strong> or <strong>!</strong>, which indicate the account has no password set and cannot be logged into directly, and <strong>!!</strong>, which means the password has never been set (common for system accounts).</p>

<div class="code-block"><pre><code># Password hash format examples:

# MD5 hash ($1$) - OLD, INSECURE
$1$saltvalue$hashvalue

# SHA-256 hash ($5$)
$5$saltvalue$hashvalue

# SHA-512 hash ($6$) - widely used
$6$rAnDoMsAlT$h4shV4lueH3r3...

# yescrypt hash ($y$) - modern default
$y$j9T$salt$hash...

# Account locked (no valid password)
username:!*:19000:0:99999:7:::

# Password never set
username:!!:19000:0:99999:7:::</code></pre></div>

<p><strong>Password aging</strong> is a critical security feature controlled by the min, max, warn, and inactive fields in /etc/shadow. The <strong>max</strong> field forces users to change their passwords periodically, reducing the window of vulnerability if a password is compromised. The <strong>min</strong> field prevents users from changing their password and immediately changing it back to the old one (to enforce real changes). The <strong>warn</strong> field ensures users are notified before their password expires, giving them time to choose a new one. The <strong>inactive</strong> field provides a grace period after expiration — if a user doesn't change their password within this period, the account is locked. The <strong>expire</strong> field allows setting an absolute date when the account will be disabled, regardless of password status. This is useful for temporary employees or contractors who should only have access for a limited time.</p>

<div class="code-block"><pre><code># View password aging information for a user
$ sudo chage -l alice
Last password change                                    : Jan 15, 2025
Password expires                                        : Apr 15, 2025
Password inactive                                       : May 15, 2025
Account expires                                         : never
Minimum number of days between password change          : 0
Maximum number of days between password change          : 90
Number of days of warning before password expires       : 7

# Set password to expire in 60 days
$ sudo chage -M 60 alice

# Set account expiration date
$ sudo chage -E 2025-12-31 alice

# Force user to change password on next login
$ sudo chage -d 0 alice

# Set minimum days between password changes
$ sudo chage -m 7 alice

# Set warning days before expiration
$ sudo chage -W 14 alice</code></pre></div>

<p>The <strong>chage</strong> command (change age) is the primary tool for managing password aging policies. It allows you to view and modify all the aging-related fields in /etc/shadow without directly editing the file. The <code>chage -l username</code> command displays the current aging information in a human-readable format. The <code>-M</code> option sets the maximum password age, <code>-m</code> sets the minimum, <code>-W</code> sets the warning period, <code>-I</code> sets the inactivity period, and <code>-E</code> sets the account expiration date. Setting <code>-d 0</code> forces the user to change their password at the next login, which is useful when creating accounts with temporary passwords or after resetting a compromised password.</p>

<p>The file permissions on /etc/shadow are critically important for security. The file should be owned by root and readable only by root (or the shadow group on some distributions). On Debian and Ubuntu systems, the file is owned by root:shadow with permissions 0640, allowing programs in the shadow group to verify passwords without needing full root access. On Red Hat-based systems, the file is typically owned by root:root with permissions 0600, meaning only root can read it. If the permissions on this file are too permissive, any user could read password hashes and attempt to crack them, completely undermining the security purpose of the shadow password system.</p>

<div class="code-block"><pre><code># Verify shadow file permissions (Debian/Ubuntu)
$ ls -l /etc/shadow
-rw-r----- 1 root shadow 1280 Jan 15 10:30 /etc/shadow

# Verify shadow file permissions (RHEL/Fedora)
$ ls -l /etc/shadow
-rw------- 1 root root 1280 Jan 15 10:30 /etc/shadow

# Fix incorrect permissions
$ sudo chmod 640 /etc/shadow
$ sudo chown root:shadow /etc/shadow

# Default password aging settings in /etc/login.defs
$ grep -E "^PASS_" /etc/login.defs
PASS_MAX_DAYS   99999
PASS_MIN_DAYS   0
PASS_WARN_AGE   7</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> When setting up production systems, always configure sensible password aging policies. A common best practice is PASS_MAX_DAYS of 90, PASS_MIN_DAYS of 1 (to prevent immediate password rotation back), and PASS_WARN_AGE of 14. For high-security environments, consider even shorter expiration periods and mandatory password complexity requirements via PAM modules.</div>

<div class="important"><strong>⚠️ Important:</strong> MD5 password hashing ($1$) is cryptographically broken and should never be used on modern systems. Ensure your system uses SHA-512 ($6$) or preferably yescrypt ($y$) for password hashing. You can check and change the default algorithm in /etc/login.defs (ENCRYPT_METHOD setting) or by using <code>authconfig --passalgo</code> on Red Hat-based systems.</div>
`
    },
    {
      title: 'User Groups',
      content: `
<p>Groups are a fundamental concept in Linux that allow you to organize users and manage permissions collectively. A <strong>group</strong> is simply a collection of user accounts that share common access rights to files, directories, devices, or other system resources. Instead of assigning permissions to individual users one at a time, you can assign them to a group and then add or remove users from that group as needed. This approach is far more scalable and maintainable, especially on systems with many users. For example, all members of a development team can be placed in a "developers" group that has read-write access to the project repository, while a "deploy" group might have access to production configuration files.</p>

<p>Every user on a Linux system has exactly one <strong>primary group</strong> and can belong to zero or more <strong>supplementary groups</strong> (also called secondary groups). The primary group is defined in the user's /etc/passwd entry (the GID field) and is typically the group that owns files created by the user. On most modern Linux distributions, a scheme called <strong>user private groups</strong> (UPG) is used: when you create a new user, a group with the same name as the user is also created and assigned as that user's primary group. This means each user has their own private group, which simplifies permission management. Supplementary groups provide additional access rights beyond what the primary group offers. For example, a user might be in the "docker" supplementary group to run Docker containers, or the "sudo" group to execute administrative commands.</p>

<div class="code-block"><pre><code># View current user's groups
$ groups
alice sudo docker developers

# View a specific user's groups
$ groups bob
bob : bob developers audio

# View detailed user and group information
$ id alice
uid=1000(alice) gid=1000(alice) groups=1000(alice),27(sudo),998(docker),1001(developers)

# View numeric GIDs
$ id -G alice
1000 27 998 1001</code></pre></div>

<p>The <strong>groupadd</strong> command creates a new group on the system. By default, it assigns the next available GID from the range specified in /etc/login.defs. You can specify a custom GID with the <strong>-g</strong> option. The <strong>-r</strong> option creates a system group, which gets a GID from the system group range (typically below 1000). System groups are used by services and daemons, similar to system user accounts. To remove a group, use <strong>groupdel</strong>. Note that you cannot remove a group if it is the primary group of any existing user — you must first change or remove those users before deleting the group. To modify a group's properties, use <strong>groupmod</strong>, which can change the group name (<strong>-n</strong>) or GID (<strong>-g</strong>).</p>

<div class="code-block"><pre><code># Create a new group
$ sudo groupadd developers

# Create a group with a specific GID
$ sudo groupadd -g 1500 testers

# Create a system group
$ sudo groupadd -r appservice

# Rename a group
$ sudo groupmod -n engineering developers

# Change a group's GID
$ sudo groupmod -g 2000 engineering

# Delete a group
$ sudo groupdel testers

# Attempting to delete a user's primary group fails
$ sudo groupdel alice
groupdel: cannot remove the primary group of user 'alice'</code></pre></div>

<p>Adding and removing users from groups is a common administrative task. The most common method is using <strong>usermod -aG</strong> to add a user to supplementary groups. The <strong>-a</strong> flag is essential — it appends the user to the specified groups without removing them from their current supplementary groups. Without <strong>-a</strong>, the <strong>-G</strong> option would replace all supplementary group memberships. Another tool for group membership management is <strong>gpasswd</strong>, which provides more granular control. The <code>gpasswd -a user group</code> command adds a user to a group, while <code>gpasswd -d user group</code> removes a user. The <code>gpasswd -A user group</code> command designates a user as a group administrator who can then add and remove members.</p>

<div class="code-block"><pre><code># Add user to supplementary groups (most common method)
$ sudo usermod -aG docker,developers alice

# Add a user to a single group
$ sudo usermod -aG docker bob

# Add a user to a group using gpasswd
$ sudo gpasswd -a charlie developers
Adding user charlie to group developers

# Remove a user from a group using gpasswd
$ sudo gpasswd -d charlie developers
Removing user charlie from group developers

# Make a user a group administrator
$ sudo gpasswd -A alice developers

# List group administrators and members
$ getent group developers
developers:x:1001:alice,bob</code></pre></div>

<p>The <strong>id</strong> command is invaluable for inspecting user and group information. It displays the user's UID, primary GID, and all supplementary groups with both names and numeric IDs. The <strong>groups</strong> command provides a simpler view, showing only the group names. Both commands can be used with or without a username argument — without one, they display information about the current user. When troubleshooting permission issues, the id command should be one of your first tools to verify that a user is in the expected groups. Remember that group membership changes take effect at the <strong>next login</strong> — if you add a user to a group while they're logged in, they'll need to log out and back in (or use <code>newgrp</code>) for the change to take effect in their current session.</p>

<div class="code-block"><pre><code># Check if a user has a specific group
$ id -nG alice | grep -w docker
docker

# Compare groups before and after adding to a new group
$ groups alice
alice : alice sudo
$ sudo usermod -aG docker alice
$ groups alice
alice : alice sudo docker

# Note: The user must re-login for changes to take effect in their session
# Current session still shows old groups:
$ groups
alice sudo

# After re-login:
$ groups
alice sudo docker

# Use newgrp for immediate effect in current shell
$ newgrp docker
$ groups
alice sudo docker</code></pre></div>

<p>Groups play a crucial role in access control across Linux. File permissions use group ownership to control which users can read, write, or execute files. Special groups like <strong>sudo</strong> or <strong>wheel</strong> control who can gain administrative privileges. The <strong>docker</strong> group grants access to the Docker daemon, the <strong>cdrom</strong> group allows access to CD/DVD drives, the <strong>audio</strong> group permits access to sound devices, and the <strong>plugdev</strong> group allows mounting removable storage. Understanding group membership is essential for both granting users the access they need and for security auditing to ensure no one has excessive permissions.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> After adding a user to a new group, the change won't take effect in their existing sessions. Instead of asking the user to log out and back in, you can have them run <code>newgrp groupname</code> to start a new shell with the updated group membership. For scripts and automation, you can use <code>sg groupname -c "command"</code> to run a single command with the additional group.</div>

<div class="important"><strong>⚠️ Important:</strong> Be cautious about adding users to powerful groups like "docker" or "sudo". Members of the docker group can effectively gain root access by mounting the host filesystem in a container, and members of sudo can execute any command as root. Always follow the principle of least privilege — only add users to the groups they absolutely need.</div>
`
    },
    {
      title: '/etc/group',
      content: `
<p>The <strong>/etc/group</strong> file is the companion to /etc/passwd that defines all groups on the system and their memberships. Just as /etc/passwd maps usernames to UIDs, /etc/group maps group names to GIDs and lists which users belong to each group. This file is world-readable (unlike /etc/shadow), because programs need to resolve GIDs to group names and determine group memberships for permission checks. Understanding the format and content of /etc/group is essential for managing access control and troubleshooting permission issues on any Linux system.</p>

<p>Each line in /etc/group represents a single group and contains four colon-separated fields: <strong>groupname:password:GID:members</strong>. The <strong>groupname</strong> is the human-readable name of the group, following similar naming conventions as usernames (lowercase letters, digits, hyphens, underscores). The <strong>password</strong> field is a legacy feature that historically allowed users to temporarily join a group using a group password. In practice, this field almost always contains an <strong>x</strong>, indicating that any group password is stored in /etc/gshadow (similar to how user passwords moved from /etc/passwd to /etc/shadow), or an empty field if no group password is set. The <strong>GID</strong> is the numeric group identifier used by the kernel. The <strong>members</strong> field is a comma-separated list of usernames who belong to this group as supplementary members. Note that users whose primary GID matches this group's GID (as set in /etc/passwd) do <strong>not</strong> appear in the members field — the system resolves primary group membership through /etc/passwd.</p>

<div class="code-block"><pre><code># View the /etc/group file
$ cat /etc/group
root:x:0:
daemon:x:1:
sudo:x:27:alice,bob
docker:x:998:alice
developers:x:1001:alice,bob,charlie
alice:x:1000:
bob:x:1001:
nogroup:x:65534:
ssh:x:105:

# View a specific group
$ grep developers /etc/group
developers:x:1001:alice,bob,charlie</code></pre></div>

<p>The <strong>GID</strong> ranges in /etc/group mirror the UID ranges in /etc/passwd. <strong>GID 0</strong> is reserved for the root group. GIDs from <strong>1 to 999</strong> (or 1 to 499 on older systems) are system groups used by services and daemons — for example, the www-data group (GID 33) is used by web servers, the mysql group is used by the database server, and the ssh group is used by the SSH daemon. GIDs from <strong>1000 and above</strong> are typically used for regular user groups. Most modern distributions use the <strong>user private group</strong> (UPG) scheme, where each user gets their own group with the same name and a matching GID. This is why you see entries like <code>alice:x:1000:</code> in /etc/group — alice's primary group is "alice" with GID 1000, and the members field is empty because alice's membership in this group is defined by the GID field in her /etc/passwd entry.</p>

<div class="code-block"><pre><code># List all system groups (GID < 1000)
$ awk -F: '$3 < 1000 {print $1, $3}' /etc/group
root 0
daemon 1
bin 2
sys 3
sudo 27
docker 998
ssh 105
...

# List all user groups (GID >= 1000)
$ awk -F: '$3 >= 1000 {print $1, $3}' /etc/group
alice 1000
bob 1001
developers 1001

# Find which groups a user belongs to (checking both /etc/passwd and /etc/group)
$ id alice
uid=1000(alice) gid=1000(alice) groups=1000(alice),27(sudo),998(docker),1001(developers)</code></pre></div>

<p>The <strong>group password</strong> field is a rarely used but interesting feature. Historically, it allowed users who were not members of a group to temporarily join it using the <strong>newgrp</strong> command by providing the group password. For example, if the "projectx" group had a password set, any user could run <code>newgrp projectx</code>, enter the group password, and gain the group's permissions for that session. However, group passwords are seldom used in modern Linux systems because they're difficult to manage securely and sudo provides a better mechanism for controlled privilege escalation. The group password data, if it exists, is stored in <strong>/etc/gshadow</strong> — the group equivalent of /etc/shadow — which is readable only by root.</p>

<div class="code-block"><pre><code># The newgrp command starts a new shell with a different primary group
$ id
uid=1000(alice) gid=1000(alice) groups=1000(alice),27(sudo),998(docker)

$ newgrp docker
$ id
uid=1000(alice) gid=998(docker) groups=1000(alice),27(sudo),998(docker)

# The sg command runs a single command with a supplementary group
$ sg docker -c "touch /shared/docker-test-file"

# Setting a group password (rarely done)
$ sudo gpasswd developers
Changing the password for group developers
New Password:
Re-enter new password:</code></pre></div>

<p>It's important to understand the distinction between <strong>primary group membership</strong> (defined in /etc/passwd) and <strong>supplementary group membership</strong> (listed in /etc/group). A user's primary group is the GID specified in their /etc/passwd entry, and it's the group that typically owns new files they create. Supplementary groups are those listed in the members field of /etc/group entries. When checking a user's complete group membership, you must consider both sources. The <strong>id</strong> and <strong>groups</strong> commands do this automatically, but if you're manually parsing /etc/group, you'll miss the primary group unless you also check /etc/passwd.</p>

<div class="code-block"><pre><code># Complete group membership resolution:
# 1. Check primary group from /etc/passwd
$ grep alice /etc/passwd
alice:x:1000:1000:Alice Smith:/home/alice:/bin/bash
# Primary group GID = 1000

# 2. Find which group has GID 1000
$ awk -F: '$3 == 1000 {print $1}' /etc/group
alice
# Primary group name = "alice"

# 3. Check supplementary groups from /etc/group
$ grep -E ",alice$|,alice,|^alice:.*:.*alice" /etc/group
sudo:x:27:alice,bob
docker:x:998:alice
developers:x:1001:alice,bob,charlie

# Or simply use the id command which does all of this:
$ id alice
uid=1000(alice) gid=1000(alice) groups=1000(alice),27(sudo),998(docker),1001(developers)

# View all groups and their members using getent
$ getent group
root:x:0:
sudo:x:27:alice,bob
docker:x:998:alice
developers:x:1001:alice,bob,charlie</code></pre></div>

<p>The <strong>getent group</strong> command is the preferred way to query group information, as it works with all naming services configured in /etc/nsswitch.conf, not just the local /etc/group file. On systems using LDAP or other network-based authentication, getent will return groups from those sources as well. You can query a specific group with <code>getent group groupname</code> or a specific GID with <code>getent group 1000</code>. This makes getent more reliable than grepping /etc/group directly, especially in enterprise environments with centralized user management.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> When you need to find all users who belong to a specific group, don't just check the members field in /etc/group. You must also check /etc/passwd for users whose primary GID matches the group's GID. A quick one-liner: <code>grep groupname /etc/group | cut -d: -f4; awk -F: -v gid=$(getent group groupname | cut -d: -f3) '$4 == gid {print $1}' /etc/passwd</code></div>

<div class="important"><strong>⚠️ Important:</strong> Remember that the members field in /etc/group only lists supplementary group members. Users whose primary GID (from /etc/passwd) matches the group's GID are also group members, even though they don't appear in the members field. Always use the <code>id</code> command for accurate group membership information.</div>
`
    },
    {
      title: 'su and sudo',
      content: `
<p>The <strong>su</strong> and <strong>sudo</strong> commands are the two primary mechanisms for gaining elevated privileges on a Linux system. While both allow you to execute commands with different user credentials, they work in fundamentally different ways and have distinct security implications. Understanding when and how to use each command is essential for responsible system administration. The <strong>su</strong> command (short for "switch user" or "substitute user") allows you to switch to another user account by providing that user's password. The <strong>sudo</strong> command (short for "superuser do") allows you to execute a single command as another user (typically root) by providing your own password, subject to rules defined in the sudoers configuration.</p>

<p>The <strong>su</strong> command is one of the oldest privilege escalation mechanisms in Unix. When you run <code>su</code> without any arguments, it defaults to switching to the root user and prompts for the root password. If the root account is disabled (as it is by default on Ubuntu), you cannot use su to become root directly. Running <code>su username</code> switches to the specified user and prompts for that user's password. A critical distinction is between <code>su</code> and <code>su -</code> (or <code>su -l</code>). The plain <code>su</code> command switches the user but retains the current environment — your PATH, HOME, and other variables remain from the original session. The <code>su -</code> command starts a full login shell, loading the target user's complete environment as if they had logged in directly. This is almost always what you want when switching to root, since root's PATH includes system administration directories like /sbin and /usr/sbin that may not be in your regular user's PATH.</p>

<div class="code-block"><pre><code># Switch to root (requires root password)
$ su
Password:
root@server:/home/alice#

# Switch to root with a login shell (recommended)
$ su -
Password:
root@server:~#

# Switch to another user
$ su - bob
Password:
bob@server:~$

# The difference: su preserves the old environment
$ echo $HOME
/home/alice
$ su
Password:
# echo $HOME
/home/alice     # Still alice's home!

# su - loads the target user's environment
$ su -
Password:
# echo $HOME
/root           # Now root's home</code></pre></div>

<p>The <strong>sudo</strong> command takes a fundamentally different approach to privilege escalation. Instead of requiring the target user's password, sudo requires the invoking user's own password (or no password, depending on configuration). This means you never need to share the root password — each authorized user authenticates with their own credentials, creating a clear audit trail of who did what. The <code>sudo command</code> syntax runs the specified command as root by default. You can target a different user with <code>sudo -u username command</code>. The <code>sudo -i</code> command starts an interactive root shell (similar to <code>su -</code>), and <code>sudo -s</code> starts a shell with root privileges but preserving your environment (similar to plain <code>su</code>).</p>

<div class="code-block"><pre><code># Run a single command as root
$ sudo cat /etc/shadow
[sudo] password for alice:
root:$6$...::19000:0:99999:7:::

# Run a command as a different user
$ sudo -u postgres psql -c "SELECT version();"

# Start an interactive root shell
$ sudo -i
root@server:~#

# Start a root shell preserving your environment
$ sudo -s
root@server:/home/alice#

# List your sudo privileges
$ sudo -l
User alice may run the following commands on server:
    (ALL : ALL) ALL

# Edit a file with root privileges safely
$ sudoedit /etc/fstab
# or equivalently:
$ sudo -e /etc/fstab</code></pre></div>

<p>Sudo's behavior is controlled by the <strong>/etc/sudoers</strong> file, which defines rules about who can run what commands as which users on which hosts. The sudoers file uses a specific syntax: <strong>user host=(runas) commands</strong>. The <strong>user</strong> field can be a username, a group (prefixed with %), or a User_Alias. The <strong>host</strong> field specifies which hosts the rule applies to (useful in environments with a shared sudoers file). The <strong>(runas)</strong> field specifies which user(s) the command can be run as. The <strong>commands</strong> field lists the allowed commands. You can also use <strong>NOPASSWD:</strong> to exempt certain commands from requiring a password. Always edit the sudoers file with <strong>visudo</strong>, which performs syntax validation before saving — a broken sudoers file can lock all users out of administrative access.</p>

<div class="code-block"><pre><code># The /etc/sudoers file structure
# Format: user  host=(runas)  commands

# Root can run anything
root    ALL=(ALL:ALL) ALL

# Members of group sudo can run anything
%sudo   ALL=(ALL:ALL) ALL

# Members of group admin can run anything (older Ubuntu)
%admin  ALL=(ALL) ALL

# Specific user can run specific commands only
bob     ALL=(ALL) /usr/bin/apt, /usr/bin/systemctl restart *

# User can run commands as any user without password
deploy  ALL=(ALL) NOPASSWD: ALL

# User can only run commands as the postgres user
dbadmin ALL=(postgres) /usr/bin/psql

# Group can run Docker commands
%docker ALL=(ALL) /usr/bin/docker

# Using aliases for cleaner configuration
User_Alias ADMINS = alice, bob, charlie
Cmnd_Alias SOFTWARE = /usr/bin/apt, /usr/bin/dpkg, /usr/bin/snap
ADMINS  ALL=(ALL) SOFTWARE</code></pre></div>

<p>Sudo maintains a <strong>logging</strong> system that records every command executed with sudo, including the user who ran it, the working directory, and the timestamp. These logs are typically stored in <code>/var/log/auth.log</code> (Debian/Ubuntu) or <code>/var/log/secure</code> (RHEL/Fedora), and are invaluable for security auditing and incident investigation. Sudo also implements a <strong>timeout</strong> mechanism — after you successfully authenticate with sudo, it remembers your credentials for a configurable period (default 15 minutes) so you don't have to re-enter your password for subsequent sudo commands. This timeout is per-terminal, meaning a new terminal window will require a fresh authentication. You can customize the timeout with the <code>timestamp_timeout</code> option in sudoers, and you can immediately invalidate your cached credentials with <code>sudo -k</code>.</p>

<div class="code-block"><pre><code># View sudo logs (Debian/Ubuntu)
$ sudo grep sudo /var/log/auth.log
Jan 15 10:30:01 server sudo: alice : TTY=pts/0 ; PWD=/home/alice ; USER=root ; COMMAND=/bin/cat /etc/shadow

# View sudo logs (RHEL/Fedora)
$ sudo grep sudo /var/log/secure

# Invalidate cached sudo credentials
$ sudo -k

# The next sudo command will require a password again
$ sudo whoami
[sudo] password for alice:
root

# Configure timeout in sudoers (in minutes)
Defaults timestamp_timeout=30

# Per-user timeout
Defaults:alice timestamp_timeout=60

# Disable timeout entirely (always require password)
Defaults timestamp_timeout=0

# Extended logging in sudoers
Defaults log_input, log_output
Defaults iolog_dir=/var/log/sudo-io/%{user}/%{runas_user}/%{tsout}</code></pre></div>

<p>When comparing <strong>sudo vs su</strong> from a security perspective, sudo is overwhelmingly the preferred choice for modern systems. Sudo provides accountability through detailed logging of who ran what command, while su only shows that someone switched to root. Sudo limits exposure by allowing users to execute only specific commands with elevated privileges, while su gives full unrestricted access. Sudo doesn't require sharing the root password, eliminating the risk of a compromised root password. Sudo supports fine-grained access control through the sudoers file, while su is all-or-nothing. Many security frameworks and compliance requirements mandate the use of sudo over su. The primary use case for su in modern systems is when you need to switch to a non-root service account for debugging or maintenance, such as <code>su - postgres</code> to administer a PostgreSQL database.</p>

<div class="code-block"><pre><code># Security comparison: sudo vs su

# With su - anyone who knows the root password becomes root
$ su -
Password: [root password needed - must be shared]
root@server:~# [full root access, limited logging]

# With sudo - each user authenticates with their own password
$ sudo -i
[sudo] password for alice: [alice's own password]
root@server:~# [full root access, but logged as alice]

# Better: use sudo for individual commands
$ sudo systemctl restart nginx
[sudo] password for alice: [logged: alice restarted nginx]

# Best: restrict sudo to only necessary commands
# In sudoers: alice ALL=(ALL) /usr/bin/systemctl restart nginx
$ sudo systemctl restart nginx
[sudo] password for alice: [works - alice is allowed this command]

$ sudo rm -rf /
[sudo] password for alice:
Sorry, user alice is not allowed to execute '/bin/rm -rf /' as root on server.</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use <code>sudo -l</code> to check what sudo privileges you have on a system. This is especially useful when you're working on a system you're not familiar with, or when troubleshooting why a sudo command is being denied. The output shows exactly which commands you're allowed to run and as which users. You can also use <code>sudo -ll</code> for a more detailed listing.</div>

<div class="important"><strong>⚠️ Important:</strong> Never use <code>sudo su -</code> as a habit. This combination bypasses sudo's per-command logging — all that will be recorded is that you ran <code>su -</code>, not the individual commands you executed as root. Instead, use <code>sudo -i</code> for an interactive root shell (which at least logs that you opened a shell), or better yet, use <code>sudo command</code> for each individual command to maintain a complete audit trail.</div>
`
    }
  ]
};

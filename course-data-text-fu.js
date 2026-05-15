var textFuCourse = {
  id: 'text-fu',
  title: 'Text Fu',
  subtitle: 'Learn to work with text files using powerful Linux tools like grep, sed, and awk to search, filter, and transform data.',
  icon: '\u{1F4DD}',
  difficulty: 'beginner',
  estimatedTime: '80 min',
  lessons: [
    {
      title: 'stdin, stdout, stderr',
      content: `
<p>Every process in Linux is born with three open channels for communicating with the outside world. These are called the <strong>standard streams</strong>, and they form the backbone of how data flows through the Linux operating system. Understanding them is essential before you can master text processing, because nearly every tool you will encounter reads input from one stream and writes output to another.</p>

<p>The three standard streams are <strong>stdin</strong> (standard input), <strong>stdout</strong> (standard output), and <strong>stderr</strong> (standard error). Each stream is assigned a numeric identifier called a <strong>file descriptor</strong>: stdin is <strong>0</strong>, stdout is <strong>1</strong>, and stderr is <strong>2</strong>. File descriptors are simply integer handles that the kernel uses to keep track of open files and communication channels for a running process.</p>

<p><strong>stdin (file descriptor 0)</strong> is the default input channel for a process. When you launch an interactive program, stdin is typically connected to your keyboard. The program reads from stdin whenever it expects user input. You can also redirect stdin so that a program reads from a file or the output of another command instead of the keyboard. For example, many text-processing utilities like <code>sort</code>, <code>grep</code>, and <code>awk</code> read from stdin when no input file is specified.</p>

<div class="code-block"><pre><code># Reading from stdin (keyboard) - type and press Ctrl+D to end
cat
Hello world
Hello world

# Reading from a file via stdin redirect
sort &lt; names.txt
Alice
Bob
Charlie</code></pre></div>

<p><strong>stdout (file descriptor 1)</strong> is the default output channel. When a program produces normal results, it writes them to stdout. By default, stdout is connected to your terminal, so you see the output on screen. You can redirect stdout to a file using the <code>&gt;</code> or <code>&gt;&gt;</code> operators, or pipe it to another command using <code>|</code>. Most Linux commands write their results to stdout so they can be chained together.</p>

<div class="code-block"><pre><code># stdout goes to the terminal by default
echo "Hello, Linux!"
Hello, Linux!

# Redirect stdout to a file
echo "Hello, Linux!" &gt; greeting.txt

# Verify the file contents
cat greeting.txt
Hello, Linux!</code></pre></div>

<p><strong>stderr (file descriptor 2)</strong> is the channel for error messages and diagnostics. It is kept separate from stdout so that you can see error messages even when you redirect normal output to a file. If stderr and stdout were the same stream, errors would get mixed into your data files, making them much harder to find and debug. By default, both stdout and stderr appear on your terminal, but they are distinct streams that can be redirected independently.</p>

<div class="code-block"><pre><code># stderr appears on the terminal even when stdout is redirected
ls /nonexistent &gt; output.txt
ls: cannot access '/nonexistent': No such file or directory

# The error message goes to stderr, so output.txt is empty
cat output.txt
# (empty file)</code></pre></div>

<p>A special device worth knowing is <strong>/dev/null</strong>. This is a virtual file that discards everything written to it and returns EOF (end of file) when read. It acts as a "black hole" for data. System administrators and script writers frequently redirect unwanted output to <strong>/dev/null</strong> to silence noisy commands or discard error messages.</p>

<div class="code-block"><pre><code># Discard stdout, keep stderr on terminal
ls /home /nonexistent &gt; /dev/null
ls: cannot access '/nonexistent': No such file or directory

# Discard stderr, keep stdout on terminal
ls /home /nonexistent 2&gt; /dev/null
/home:
alice  bob

# Discard everything
ls /home /nonexistent &gt; /dev/null 2&gt;&amp;1</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> You can check where a process's file descriptors point by looking in <code>/proc/&lt;PID&gt;/fd</code>. For example, <code>ls -l /proc/$$/fd</code> shows the file descriptors for your current shell. You will see that 0, 1, and 2 are linked to your terminal device (such as <code>/dev/pts/0</code>).</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> Always remember the file descriptor numbers: <strong>0 = stdin</strong>, <strong>1 = stdout</strong>, <strong>2 = stderr</strong>. These numbers are used in redirection syntax. For example, <code>2&gt;</code> redirects stderr because 2 is the file descriptor for stderr. If you forget which number is which, redirection commands will be confusing.</div>

<p>The standard streams are more than just a convention — they are a design principle. Because virtually every Linux program follows the same stdin/stdout/stderr model, you can combine tools in powerful and creative ways. A command that reads stdin and writes stdout can be placed in the middle of a pipeline, and the separation of stderr ensures that errors never silently corrupt your data. This architecture is what makes the Linux command line so incredibly flexible.</p>
`
    },
    {
      title: 'Redirects',
      content: `
<p>Redirection is the mechanism by which you control where a command's input comes from and where its output goes. Instead of accepting the defaults (keyboard for input, terminal for output), you can redirect streams to files, devices, or even other streams. Mastering redirection is crucial for working efficiently on the Linux command line and for writing robust shell scripts.</p>

<p>The most common redirect operator is the <strong>output redirect</strong> (<code>&gt;</code>). It sends stdout to a file, overwriting any existing content. If the file does not exist, it is created. The <strong>append redirect</strong> (<code>&gt;&gt;</code>) works similarly but adds output to the end of the file instead of overwriting it. These two operators are the bread and butter of saving command output.</p>

<div class="code-block"><pre><code># Overwrite file with stdout
echo "First line" &gt; myfile.txt
cat myfile.txt
First line

# Append to file
echo "Second line" &gt;&gt; myfile.txt
cat myfile.txt
First line
Second line

# Be careful: &gt; overwrites!
echo "Oops, gone!" &gt; myfile.txt
cat myfile.txt
Oops, gone!</code></pre></div>

<p>The <strong>input redirect</strong> (<code>&lt;</code>) feeds a file into a command's stdin. While many commands accept a filename as an argument, some tools only read from stdin, making input redirection necessary. You will see it used frequently with commands like <code>mail</code>, <code>mysql</code>, and various text-processing utilities.</p>

<div class="code-block"><pre><code># Read from a file instead of the keyboard
sort &lt; fruits.txt
apple
banana
cherry

# Count lines in a file using input redirect
wc -l &lt; /etc/passwd
42</code></pre></div>

<p>The <strong>here document</strong> (<code>&lt;&lt;</code>) lets you provide multiple lines of input directly in the shell without creating a temporary file. You specify a delimiter word, and everything up to a line containing only that delimiter becomes stdin. Here documents are extremely useful in shell scripts for embedding configuration blocks, email bodies, or multi-line SQL queries.</p>

<div class="code-block"><pre><code># Here document - feed multiple lines to cat
cat &lt;&lt; EOF
Hello, this is a here document.
It can span multiple lines.
The delimiter 'EOF' marks the end.
EOF
Hello, this is a here document.
It can span multiple lines.
The delimiter 'EOF' marks the end.

# Here document in a script with variable expansion
NAME="Alice"
cat &lt;&lt; EOF
Welcome, $NAME!
Today is $(date).
EOF
Welcome, Alice!
Today is Mon Jan 15 10:30:00 UTC 2024.</code></pre></div>

<p>The <strong>here string</strong> (<code>&lt;&lt;&lt;</code>) is a simpler variant that provides a single string as stdin. It is essentially a shorthand for <code>echo "string" |</code> but without spawning a subshell. Here strings are convenient for quickly feeding a string to a command that expects stdin.</p>

<div class="code-block"><pre><code># Here string - feed a single string to a command
grep "hello" &lt;&lt;&lt; "say hello to the world"
say hello to the world

# Compare: equivalent pipe approach
echo "say hello to the world" | grep "hello"
say hello to the world

# Useful with bc for quick math
bc &lt;&lt;&lt; "2^10"
1024</code></pre></div>

<p>Redirecting <strong>stderr</strong> uses the <code>2&gt;</code> operator, because 2 is the file descriptor for stderr. You can redirect stderr to a file for logging errors, or to <code>/dev/null</code> to silence them. To redirect <strong>both stdout and stderr</strong> to the same file, you can use <code>&amp;&gt;</code> (bash shorthand) or the portable <code>&gt;file 2&gt;&amp;1</code> syntax, which means "redirect stdout to file, then redirect stderr to wherever stdout is going."</p>

<div class="code-block"><pre><code># Redirect stderr to a file
ls /home /nonexistent 2&gt; errors.txt
/home:
alice  bob

cat errors.txt
ls: cannot access '/nonexistent': No such file or directory

# Redirect both stdout and stderr (bash shorthand)
ls /home /nonexistent &amp;&gt; all_output.txt

# Portable way: redirect both stdout and stderr
ls /home /nonexistent &gt; all_output.txt 2&gt;&amp;1

# Append both stdout and stderr
ls /home /nonexistent &gt;&gt; log.txt 2&gt;&amp;1</code></pre></div>

<p><strong>/dev/null</strong> is your best friend for discarding output. It is a special device file that silently absorbs anything written to it. Common patterns include sending stderr to <code>/dev/null</code> to suppress error messages, or sending all output to <code>/dev/null</code> when you only care about the exit code.</p>

<div class="code-block"><pre><code># Suppress errors only
find / -name "config.yaml" 2&gt; /dev/null

# Suppress all output, check exit code only
grep -q "pattern" file.txt &gt; /dev/null 2&gt;&amp;1 &amp;&amp; echo "Found!"

# Discard stdout, keep stderr
command &gt; /dev/null</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> The order of redirections matters! <code>&gt;file 2&gt;&amp;1</code> first redirects stdout to the file, then redirects stderr to the same place (the file). But <code>2&gt;&amp;1 &gt;file</code> first redirects stderr to where stdout currently points (the terminal), then redirects stdout to the file — stderr still goes to the terminal! Always place the <code>2&gt;&amp;1</code> after the <code>&gt;file</code>.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> Using <code>&gt;</code> will <strong>overwrite</strong> an existing file without warning. There is no undo. If you want to protect against accidental overwrites, set the <code>noclobber</code> shell option with <code>set -o noclobber</code>. Then <code>&gt;</code> will fail if the file already exists; use <code>&gt;|</code> to force overwrite.</div>

<p>Understanding the difference between <strong>pipes</strong> and <strong>redirects</strong> is essential. A redirect sends output to a file; a pipe sends output to another command. Use <code>&gt;</code> when you want to save results to a file, and use <code>|</code> when you want to process results further. You can even combine them: <code>cat file | sort | uniq &gt; sorted_unique.txt</code> processes data through a pipeline and saves the final result to a file.</p>
`
    },
    {
      title: 'Pipes',
      content: `
<p>The <strong>pipe</strong> operator (<code>|</code>) is one of the most powerful features of the Linux command line. It takes the stdout of one command and feeds it directly into the stdin of another, creating a continuous data flow between processes. Pipes embody the Unix philosophy of building complex functionality by combining simple, focused tools.</p>

<p>When you use a pipe, the shell creates a <strong>pipeline</strong> — a sequence of processes connected so that the output of each process feeds directly as input to the next. The kernel sets up an in-memory buffer (a pipe) between the processes, and data flows through it in real time. This means processes run concurrently, not sequentially; the first command starts producing output before the last command has even begun reading.</p>

<div class="code-block"><pre><code># Basic pipe: search for a process
ps aux | grep nginx
root      1234  0.1  2.3  45678  9012 ?        Ss   10:00   0:00 nginx: master
www-data  1235  0.0  1.1  34567  7890 ?        S    10:00   0:00 nginx: worker

# Pipe chain: find unique sorted words
echo "apple banana apple cherry banana" | tr ' ' '\\n' | sort | uniq
apple
banana
cherry

# Count files in a directory
ls /etc | wc -l
247</code></pre></div>

<p>A critical difference between pipes and redirects is that <strong>pipes connect commands to commands</strong>, while <strong>redirects connect commands to files</strong>. You cannot pipe output to a file (you must use <code>&gt;</code>), and you cannot redirect input from another command (you must use <code>|</code>). Understanding this distinction prevents one of the most common beginner mistakes.</p>

<div class="code-block"><pre><code># WRONG: cannot pipe to a file
ls | output.txt
bash: output.txt: command not found

# CORRECT: redirect to a file
ls &gt; output.txt

# WRONG: cannot redirect from a command
sort &lt; ls
bash: ls: No such file or directory

# CORRECT: pipe from a command
ls | sort</code></pre></div>

<p>Pipelines truly shine when you combine multiple commands into a processing chain. A common pattern is to extract, filter, sort, and format data in a single pipeline. Each command does one thing well, and the pipe connects them into a powerful workflow.</p>

<div class="code-block"><pre><code># Find the top 5 largest files in a directory
du -h * | sort -rh | head -5
2.3G    videos
1.1G    backups
450M    images
120M    documents
55M     music

# Count how many times each HTTP status code appears in a log
awk '{print $9}' access.log | sort | uniq -c | sort -rn
  15234 200
   2345 304
    891 404
    234 500

# Extract email domains from a list, find unique ones, and sort
cut -d'@' -f2 emails.txt | sort | uniq -c | sort -rn
    120 gmail.com
     85 yahoo.com
     42 hotmail.com</code></pre></div>

<p>The <strong>tee</strong> command is a special utility designed to work with pipes. It reads from stdin and writes to both stdout and one or more files simultaneously. Think of it as a T-junction in a pipe — it lets you tap off a copy of the data flowing through a pipeline without interrupting the flow. This is invaluable for debugging pipelines and for saving intermediate results.</p>

<div class="code-block"><pre><code># Save output to a file while still seeing it on screen
ls -la | tee filelist.txt
total 48
drwxr-xr-x 5 alice alice 4096 Jan 15 10:00 .
drwxr-xr-x 3 root  root  4096 Jan 10 08:00 ..
...

# Save intermediate results in a pipeline
cat access.log | tee raw.log | grep "ERROR" | tee errors.log | wc -l
42

# Append to a file with tee -a
echo "New entry" | tee -a log.txt</code></pre></div>

<p>By default, a pipeline returns the exit status of the <strong>last command</strong>. This means if an earlier command fails, the pipeline may still report success. The <strong>pipefail</strong> shell option changes this behavior: when set, the pipeline's exit status is the value of the last (rightmost) command that failed, or zero if all commands succeed. This is essential for robust scripting.</p>

<div class="code-block"><pre><code># Default behavior: only last command's exit status matters
false | true
echo $?
0

# With pipefail: pipeline fails if any command fails
set -o pipefail
false | true
echo $?
1

# Recommended for scripts
set -euo pipefail</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> You can use the <code>PIPESTATUS</code> array variable in bash to check the exit status of each individual command in a pipeline. For example, after running <code>ls | sort | uniq</code>, <code>echo "\${PIPESTATUS[@]}"</code> shows the exit codes for <code>ls</code>, <code>sort</code>, and <code>uniq</code> respectively.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> Pipes only carry stdout. If a command in the middle of a pipeline writes to stderr, that error output goes to the terminal, not through the pipe. If you need to pipe stderr as well, redirect it first: <code>command 2&gt;&amp;1 | grep "error"</code>.</div>

<p>Real-world pipelines can be quite sophisticated. Here are some practical examples you might use daily: finding the most active IP addresses in a web server log, summarizing disk usage across multiple directories, extracting specific fields from CSV data, and monitoring log files in real time. The key is to think of each problem as a series of transformations: extract, filter, transform, sort, and format. Each step maps naturally to a Linux text-processing tool.</p>

<div class="code-block"><pre><code># Top 10 IP addresses from Apache access log
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10

# Find recently modified config files
find /etc -name "*.conf" -mtime -7 | xargs ls -la

# Live monitoring: filter a log for errors as they appear
tail -f /var/log/syslog | grep --line-buffered "error"

# Calculate total size of all PDF files
find . -name "*.pdf" -print0 | xargs -0 du -ch | tail -1
125M    total</code></pre></div>
`
    },
    {
      title: 'grep Basics',
      content: `
<p><strong>grep</strong> stands for "global regular expression print" — a name that traces back to the <code>g/re/p</code> command in the original Unix text editor <code>ed</code>. It is one of the most frequently used commands in Linux, and for good reason: grep searches text for lines matching a pattern and prints them. Whether you are hunting through log files, filtering command output, or searching an entire codebase, grep is the tool you will reach for first.</p>

<p>At its simplest, grep takes a pattern and one or more filenames. It reads each file line by line and outputs any line containing a match. If no filename is given, grep reads from stdin, making it perfect for use in pipelines. The pattern can be a simple string or a complex regular expression.</p>

<div class="code-block"><pre><code># Basic search in a file
grep "error" /var/log/syslog
Jan 15 10:23:01 server sshd[1234]: error: PAM authentication failure
Jan 15 11:45:22 server kernel: error: disk write failed

# Search from stdin (pipeline)
ps aux | grep nginx
root      1234  0.1  2.3  45678  9012 ?        Ss   10:00   0:00 nginx: master

# Search in multiple files
grep "TODO" project1.py project2.py project3.py
project1.py:# TODO: fix error handling
project2.py:# TODO: add input validation</code></pre></div>

<p>grep's power lies in its many flags that modify its behavior. The <strong>-i</strong> flag makes the search case-insensitive, which is essential when you are not sure of the capitalization. The <strong>-r</strong> (or <strong>-R</strong>) flag searches recursively through directories, making it easy to search entire projects. The <strong>-n</strong> flag displays line numbers alongside matches, which helps you locate results quickly in large files.</p>

<div class="code-block"><pre><code># Case-insensitive search
grep -i "error" logfile.txt
ERROR: disk full
error: connection timeout
Warning: minor error detected

# Recursive search through a directory
grep -r "function main" src/
src/main.c:int main(int argc, char *argv[]) {
src/app.js:function main() {

# Show line numbers
grep -n "password" config.yaml
7:  password: secret123
23:  # password: old_password</code></pre></div>

<p>Other essential flags include <strong>-c</strong> to count matching lines instead of showing them, <strong>-v</strong> to invert the match (showing lines that do NOT match), <strong>-l</strong> to list only the filenames that contain a match, and <strong>-w</strong> to match whole words only, preventing partial matches.</p>

<div class="code-block"><pre><code># Count matching lines
grep -c "ERROR" server.log
42

# Invert match: show lines that don't match
grep -v "^#" config.conf | grep -v "^$"
Listen 80
ServerName example.com
DocumentRoot /var/www/html

# List filenames containing a match
grep -rl "FIXME" src/
src/parser.c
src/utils.py

# Match whole words only
grep -w "the" document.txt
the quick brown fox
# (does NOT match "other" or "there")</code></pre></div>

<p>Beyond simple string matching, grep supports <strong>regular expressions</strong>, which let you describe complex text patterns. By default, grep uses <strong>basic regular expressions</strong> (BRE), where certain characters have special meaning. For more powerful patterns, use the <strong>-E</strong> flag (or the <code>egrep</code> command) to enable <strong>extended regular expressions</strong> (ERE), which support additional operators like <code>+</code>, <code>?</code>, <code>|</code>, and <code>()</code> without escaping.</p>

<div class="code-block"><pre><code># Match lines starting with "Error"
grep "^Error" logfile.txt
Error: connection failed
Error: timeout exceeded

# Match lines ending with a semicolon
grep ";\$" config.txt
host = localhost;
port = 3306;

# Extended regex: match "error" or "warning"
grep -E "error|warning" app.log
[WARN] warning: deprecated API call
[ERR] error: database connection lost

# Match IP address pattern (simplified)
grep -E "[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}" access.log
192.168.1.100 - - [15/Jan/2024:10:00:01] "GET /index.html"
10.0.0.5 - - [15/Jan/2024:10:01:15] "POST /api/data"</code></pre></div>

<p>You may also encounter <strong>fgrep</strong> (or <code>grep -F</code>), which treats the pattern as a fixed string with no special regex characters. This is faster and safer when you are searching for literal text that might contain characters like <code>.</code> or <code>*</code> that would otherwise be interpreted as regex metacharacters.</p>

<div class="code-block"><pre><code># fgrep treats the pattern literally (no regex)
fgrep "file.txt" readme.md
See file.txt for more information.
# The dot in "file.txt" matches a literal dot, not "any character"

# Search for a literal asterisk
grep -F "*.conf" notes.txt
Edit *.conf files in the config directory.

# Search for multiple fixed strings at once
grep -F -e "ERROR:" -e "FATAL:" -e "PANIC:" app.log
ERROR: disk full
FATAL: out of memory
PANIC: kernel corruption</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> Use <code>grep --color=auto</code> to highlight matching text in the terminal. Most modern Linux distributions alias <code>grep</code> to <code>grep --color=auto</code> by default, but if yours does not, add <code>export GREP_OPTIONS="--color=auto"</code> to your <code>~/.bashrc</code>. The highlighted matches make it much easier to spot what you are looking for in long outputs.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> Be careful when grep finds itself in the process list! Running <code>ps aux | grep nginx</code> will often show the grep command itself as a match. To avoid this, use a character class trick: <code>ps aux | grep "[n]ginx"</code>. The brackets prevent grep from matching its own command line because the pattern "[n]ginx" does not literally appear in the process args.</div>

<p>Here are some practical, real-world grep examples that demonstrate its versatility. These patterns come up frequently in system administration, development, and data analysis tasks.</p>

<div class="code-block"><pre><code># Find all email addresses in a file
grep -E "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" contacts.txt

# Show 2 lines of context around each match
grep -C 2 "CRITICAL" server.log
Jan 15 10:22:59 server app[5678]: Connection established
Jan 15 10:23:00 server app[5678]: Retrying operation
Jan 15 10:23:01 server app[5678]: CRITICAL: Database unreachable
Jan 15 10:23:02 server app[5678]: Failover initiated
Jan 15 10:23:03 server app[5678]: Backup server contacted

# Search for all .py files containing "import requests"
grep -rl "import requests" --include="*.py" .

# Find lines with exactly 4 digits
grep -E "^[0-9]{4}$" pins.txt</code></pre></div>
`
    },
    {
      title: 'Regular Expressions',
      content: `
<p><strong>Regular expressions</strong> (often abbreviated as regex or regexp) are a powerful notation for describing text patterns. They are not a Linux tool themselves, but a language used by many tools including grep, sed, awk, Perl, Python, and more. Learning regex unlocks a whole new level of text-processing capability, allowing you to describe complex search patterns with concise expressions.</p>

<p>At its core, a regex is a string where some characters are <strong>literals</strong> (matching themselves) and others are <strong>metacharacters</strong> (matching something more abstract). The basic metacharacters are the dot <code>.</code> (matches any single character), the asterisk <code>*</code> (matches zero or more of the preceding element), the caret <code>^</code> (matches the beginning of a line), and the dollar sign <code>$</code> (matches the end of a line).</p>

<div class="code-block"><pre><code># Dot matches any single character
grep "h.t" words.txt
hat  hot  hit  hut

# Asterisk matches zero or more of preceding character
grep "ab*c" patterns.txt
ac      (b appears 0 times)
abc     (b appears 1 time)
abbc    (b appears 2 times)

# Caret anchors to the start of a line
grep "^Hello" greetings.txt
Hello, World!
Hello there!

# Dollar sign anchors to the end of a line
grep "end$" document.txt
the end
this is the end</code></pre></div>

<p><strong>Character classes</strong> let you match any one character from a set. Square brackets <code>[...]</code> define a set of characters to match, and <code>[^...]</code> defines a set of characters NOT to match. You can use ranges like <code>[a-z]</code>, <code>[0-9]</code>, and <code>[A-Z]</code> inside brackets. The backslash <code>\\</code> escapes a metacharacter so it matches literally.</p>

<div class="code-block"><pre><code># Match any vowel
grep "[aeiou]" words.txt
apple
orange

# Match any digit
grep "[0-9]" data.txt
item123
order456

# Negated character class: match lines with no digits
grep "[^0-9]" mixed.txt
hello world
test data

# Match a literal dot (escape the metacharacter)
grep "3\\.14" numbers.txt
3.14
pi = 3.14159</code></pre></div>

<p><strong>Extended regular expressions</strong> (ERE), enabled with <code>grep -E</code> or <code>egrep</code>, add several powerful operators. The plus <code>+</code> matches one or more (unlike <code>*</code> which matches zero or more). The question mark <code>?</code> matches zero or one. The pipe <code>|</code> acts as an OR operator. Parentheses <code>()</code> group patterns together. And curly braces <code>{n,m}</code> specify exact repetition counts.</p>

<div class="code-block"><pre><code># + matches one or more (at least one)
grep -E "go+gle" words.txt
gogle   (one 'o')
google  (two 'o')
gooogle (three 'o')
# but NOT "ggle" (zero 'o')

# ? matches zero or one
grep -E "colou?r" words.txt
color   (zero 'u')
colour  (one 'u')

# | acts as OR
grep -E "cat|dog" animals.txt
cat
dog

# {n,m} specifies repetition
grep -E "[0-9]{3}-[0-9]{4}" phones.txt
555-1234
800-9999

# Grouping with ()
grep -E "(ab)+" text.txt
ab
abab
ababab</code></pre></div>

<p>For convenience, many regex engines provide <strong>shorthand character classes</strong>. <code>\\d</code> matches any digit (equivalent to <code>[0-9]</code>). <code>\\w</code> matches any word character (equivalent to <code>[a-zA-Z0-9_]</code>). <code>\\s</code> matches any whitespace character (spaces, tabs, newlines). Their uppercase counterparts <code>\\D</code>, <code>\\W</code>, and <code>\\S</code> match the opposite. The <code>\\b</code> metacharacter matches a word boundary, useful for finding whole words.</p>

<div class="code-block"><pre><code># Shorthand classes in grep -P (Perl-compatible regex)
grep -P "\\d{3}" data.txt
123
456

grep -P "\\bword\\b" text.txt
word
# matches "word" but not "sword" or "words"

# \\s matches whitespace
grep -P "hello\\sworld" text.txt
hello world
hello   world

# \\w matches word characters
grep -P "\\w+@\\w+\\.\\w+" emails.txt
user@example.com
admin@server.org</code></pre></div>

<p><strong>Anchors</strong> are metacharacters that match positions rather than characters. <code>^</code> matches the start of a line, <code>$</code> matches the end, <code>\\b</code> matches a word boundary, and <code>\\B</code> matches a non-word-boundary. Anchors are zero-width — they do not consume characters, they just assert that a position in the text meets a condition.</p>

<div class="code-block"><pre><code># Match lines that are exactly "done"
grep -E "^done$" status.txt
done

# Match words starting with "pre"
grep -E "\\bpre\\w*" dictionary.txt
prefix
prepare
predict

# Match lines that are not empty (have at least one character)
grep -E "." file.txt
this line has content
this one too

# Match a word ending with "ing"
grep -E "\\w+ing\\b" verbs.txt
running
swimming
thinking</code></pre></div>

<p><strong>Backreferences</strong> allow you to refer to text matched by a previous group in the same regex. If you wrap a pattern in parentheses, you can refer back to it with <code>\\1</code>, <code>\\2</code>, etc. This is useful for finding repeated words or matching paired delimiters.</p>

<div class="code-block"><pre><code># Find repeated words (e.g., "the the")
grep -E "\\b(\\w+) \\1\\b" document.txt
the the quick brown fox
it was a big big surprise

# Match opening and closing HTML tags (simplified)
grep -E "<(\\w+)>.*</\\1>" html.txt
<title>My Page</title>
<div>Content here</div>

# Match quotes with matching delimiters
grep -E "(['\"])(.*)\\1" text.txt
"hello world"
'it works'</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> Regex flavors vary between tools. grep uses POSIX regex (BRE by default, ERE with -E). sed uses BRE. awk uses ERE. Perl and Python use their own more powerful flavors. When a regex does not work as expected, check which flavor your tool supports. Use <code>grep -P</code> for Perl-compatible regex if you need advanced features like <code>\\d</code>, <code>\\w</code>, or look-ahead assertions.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> A common mistake is confusing <code>*</code> in regex with <code>*</code> in shell globbing. In shell globbing, <code>*</code> means "any string of characters." In regex, <code>*</code> means "zero or more of the preceding element." So <code>.*</code> in regex is closer to what <code>*</code> means in the shell. The regex <code>a*</code> matches "", "a", "aa", "aaa", etc. — not "any string starting with a" as you might expect from glob syntax.</div>

<p>Practice is the key to mastering regular expressions. Start with simple patterns and gradually build complexity. Use tools like <code>grep -E</code> to test your patterns against sample data before using them in scripts. Remember that while regex is powerful, overly complex patterns become hard to read and maintain. Often, a simpler regex combined with other tools (like sed or awk) is more practical than a single enormous regex.</p>
`
    },
    {
      title: 'sed',
      content: `
<p><strong>sed</strong> (stream editor) is a non-interactive text editor that processes text line by line. Unlike editors such as vim or nano, sed reads input, applies a set of editing commands, and writes output — all without human intervention. This makes it ideal for automated text transformations, batch editing, and integration into pipelines.</p>

<p>The most common sed operation is <strong>substitution</strong>, using the syntax <code>s/old/new/</code>. This replaces the first occurrence of "old" with "new" on each line. To replace every occurrence on a line, add the <strong>global flag</strong> <code>g</code>: <code>s/old/new/g</code>. Without <code>g</code>, only the first match on each line is replaced.</p>

<div class="code-block"><pre><code># Basic substitution (first occurrence only)
echo "hello world hello" | sed 's/hello/hi/'
hi world hello

# Global substitution (all occurrences)
echo "hello world hello" | sed 's/hello/hi/g'
hi world hi

# Substitute in a file (output to stdout, file unchanged)
sed 's/cat/dog/g' pets.txt
I have a dog named spot
My dog likes to chase mice

# Use a different delimiter (useful when pattern contains /)
echo "/home/user/docs" | sed 's|/home/user|/var/data|'
/var/data/docs</code></pre></div>

<p>sed can also <strong>delete lines</strong> with the <code>d</code> command and <strong>print lines</strong> with the <code>p</code> command. When using the <code>p</code> command, you typically also use the <strong>-n</strong> flag to suppress automatic printing, otherwise each line is printed twice (once by default, once by <code>p</code>).</p>

<div class="code-block"><pre><code># Delete blank lines
sed '/^$/d' document.txt
Line one
Line two
Line three

# Delete lines matching a pattern
sed '/DEBUG/d' app.log
ERROR: connection failed
INFO: server started

# Print only matching lines (like grep)
sed -n '/ERROR/p' app.log
ERROR: connection failed

# Print lines 5 to 10
sed -n '5,10p' document.txt</code></pre></div>

<p>The <strong>-i</strong> flag edits files in place, modifying the original file. You can optionally provide a backup extension: <code>sed -i.bak</code> creates a backup with the <code>.bak</code> extension before modifying the original. Without a backup extension, the original file is overwritten. The <strong>-e</strong> flag lets you specify multiple editing commands on the command line.</p>

<div class="code-block"><pre><code># Edit a file in place (no backup!)
sed -i 's/oldhost/newhost/g' config.txt

# Edit in place with backup
sed -i.bak 's/http/https/g' website.conf
# Creates website.conf.bak with original content

# Multiple commands with -e
sed -e 's/cat/dog/g' -e 's/bird/fish/g' animals.txt
I have a dog and a fish

# Multiple commands with semicolons
sed 's/cat/dog/g; s/bird/fish/g' animals.txt
I have a dog and a fish

# Multiple commands in a script file
sed -f transform.sed input.txt</code></pre></div>

<p><strong>Address ranges</strong> let you limit which lines a command applies to. You can specify line numbers, regex patterns, or ranges. This gives you precise control over which parts of a file are modified.</p>

<div class="code-block"><pre><code># Substitute only on line 3
sed '3s/old/new/' file.txt

# Substitute on lines 5 through 10
sed '5,10s/old/new/g' file.txt

# Substitute from line matching "START" to line matching "END"
sed '/START/,/END/s/old/new/g' file.txt

# Delete the first line
sed '1d' file.txt

# Delete the last line
sed '$d' file.txt

# Delete lines 3 through 5
sed '3,5d' file.txt

# Substitute only on lines containing "config"
sed '/config/s/true/false/' settings.txt</code></pre></div>

<p>beyond substitution and deletion, sed supports <strong>insert</strong> (i), <strong>append</strong> (a), and <strong>change</strong> (c) commands. Insert adds text before the current line, append adds text after the current line, and change replaces the entire current line with new text.</p>

<div class="code-block"><pre><code># Insert a line before line 3
sed '3i\\Inserted line' file.txt
Line 1
Line 2
Inserted line
Line 3

# Append a line after line 3
sed '3a\\Appended line' file.txt
Line 1
Line 2
Line 3
Appended line

# Replace line 3 entirely
sed '3c\\Replaced line' file.txt
Line 1
Line 2
Replaced line

# Insert before lines matching a pattern
sed '/header/i\\<div class="container">' index.html</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> Use the substitution command with <strong>capture groups</strong> for powerful transformations. Wrap part of the pattern in <code>\\(</code> and <code>\\)</code> (or <code>(</code> and <code>)</code> with <code>-E</code>), then refer to it with <code>\\1</code> in the replacement. For example, <code>sed -E 's/([A-Z]+)/[\\1]/g'</code> wraps all uppercase words in brackets.</div>

<div class="code-block"><pre><code># Swap two fields using backreferences
echo "Doe, John" | sed -E 's/([^,]+), (.*)/\\2 \\1/'
John Doe

# Add quotes around all IP addresses
echo "Server 192.168.1.1 failed" | sed -E 's/([0-9]{1,3}\\.){3}[0-9]{1,3}/"&"/'
Server "192.168.1.1" failed

# Remove HTML tags
echo "<b>Bold text</b>" | sed -E 's/<[^>]+>//g'
Bold text</code></pre></div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> The <code>-i</code> flag behaves differently on different systems. On GNU sed (Linux), <code>sed -i 's/a/b/' file</code> works without a backup extension. On BSD sed (macOS), you must provide a backup extension or use an empty string: <code>sed -i '' 's/a/b/' file</code>. For cross-platform scripts, always specify a backup extension or test the behavior on your system.</div>

<p>Here are some practical sed one-liners that you will find useful in everyday work. These demonstrate the versatility of sed for common text-processing tasks.</p>

<div class="code-block"><pre><code># Remove leading whitespace
sed 's/^[ \\t]*//' file.txt

# Remove trailing whitespace
sed 's/[ \\t]*$//' file.txt

# Remove empty lines
sed '/^$/d' file.txt

# Double-space a file
sed 'G' file.txt

# Remove duplicate consecutive lines
sed '$!N; /^\\(.*\\)\\n\\1$/!P; D' file.txt

# Print lines 10 to 20
sed -n '10,20p' file.txt

# Reverse order of lines (emulates tac)
sed -n '1!G; h; $p' file.txt

# Add line numbers
sed '=' file.txt | sed 'N; s/\\n/\\t/'</code></pre></div>
`
    },
    {
      title: 'awk',
      content: `
<p><strong>awk</strong> is a full-featured programming language designed specifically for text processing. Named after its creators (Aho, Weinberger, and Kernighan), awk excels at working with structured text — data that is organized into fields and records. While grep finds lines and sed transforms them, awk can both filter and process data with the full power of a programming language.</p>

<p>The basic structure of an awk program is <strong>pattern { action }</strong>. awk reads input line by line (each line is a <strong>record</strong>), and for each line, it checks the pattern. If the pattern matches, the action is executed. If no pattern is given, the action runs for every line. If no action is given, the line is printed. By default, awk splits each line into <strong>fields</strong> based on whitespace.</p>

<div class="code-block"><pre><code># Print every line (no pattern, no action = default print)
awk '{print}' file.txt

# Print specific fields ($1 = first field, $2 = second field)
echo "Alice 30 Engineer" | awk '{print $1, $3}'
Alice Engineer

# Print the last field
echo "one two three four" | awk '{print $NF}'
four

# Print lines where the third field is greater than 50
echo -e "Alice 30\\nBob 60\\nCarol 45" | awk '$2 &gt; 50 {print $1}'
Bob</code></pre></div>

<p>awk provides several built-in <strong>variables</strong> that give you access to the structure of the input. <strong>$0</strong> is the entire current line. <strong>$1</strong>, <strong>$2</strong>, etc. are individual fields. <strong>NF</strong> (Number of Fields) is the count of fields in the current line, and <strong>$NF</strong> is the value of the last field. <strong>NR</strong> (Number of Records) is the current line number. <strong>FS</strong> (Field Separator) controls how fields are split, and <strong>OFS</strong> (Output Field Separator) controls how they are joined in output.</p>

<div class="code-block"><pre><code># NR - current line number
echo -e "line1\\nline2\\nline3" | awk '{print NR, $0}'
1 line1
2 line2
3 line3

# NF - number of fields in current line
echo -e "a b c\\nd e\\nf" | awk '{print NR, NF}'
1 3
2 2
3 1

# $NF - last field
echo -e "Alice 30 Engineer\\nBob 25 Doctor" | awk '{print $1, $NF}'
Alice Engineer
Bob Doctor

# Custom field separator with -F
echo "alice:30:engineer" | awk -F: '{print $1, $3}'
alice engineer</code></pre></div>

<p><strong>BEGIN</strong> and <strong>END</strong> blocks are special patterns that execute before any input is read and after all input has been processed, respectively. BEGIN is commonly used to set variables like FS and print headers. END is used for printing summaries, totals, and other aggregate results.</p>

<div class="code-block"><pre><code># BEGIN and END blocks
echo -e "Alice 85\\nBob 92\\nCarol 78" | awk 'BEGIN {print "Student Scores"; print "---"} {total += $2; count++} END {print "---"; print "Average:", total/count}'
Student Scores
---
---
Average: 85

# Set field separator in BEGIN
awk 'BEGIN {FS=","; OFS=" - "} {print $1, $2}' data.csv
Alice - 85
Bob - 92

# Sum a column
awk '{sum += $1} END {print "Total:", sum}' numbers.txt
Total: 1050</code></pre></div>

<p>awk supports standard <strong>programming constructs</strong>: <code>if/else</code> for conditional logic, <code>for</code> and <code>while</code> loops for iteration, and user-defined functions. This makes awk surprisingly capable as a data-processing language, far beyond simple field extraction.</p>

<div class="code-block"><pre><code># if/else in awk
echo -e "Alice 85\\nBob 45\\nCarol 72" | awk '{if ($2 &gt;= 70) grade="Pass"; else grade="Fail"; print $1, grade}'
Alice Pass
Bob Fail
Carol Pass

# for loop in awk
awk '{
  for (i = 1; i &lt;= NF; i++) {
    print "Field", i, ":", $i
  }
}' &lt;&lt;&lt; "hello world foo"
Field 1 : hello
Field 2 : world
Field 3 : foo

# while loop
awk 'BEGIN {
  i = 1
  while (i &lt;= 5) {
    print i
    i++
  }
}'
1
2
3
4
5</code></pre></div>

<p>awk includes many <strong>built-in functions</strong> for string manipulation, math, and I/O. Common string functions include <code>length()</code>, <code>substr()</code>, <code>split()</code>, <code>gsub()</code>, <code>sub()</code>, <code>toupper()</code>, <code>tolower()</code>, and <code>index()</code>. Mathematical functions include <code>int()</code>, <code>sqrt()</code>, <code>sin()</code>, <code>cos()</code>, and <code>rand()</code>.</p>

<div class="code-block"><pre><code># length() - string length
echo "hello" | awk '{print length($0)}'
5

# toupper() and tolower()
echo "Hello World" | awk '{print toupper($0)}'
HELLO WORLD

# substr() - extract substring
echo "Hello World" | awk '{print substr($0, 7, 5)}'
World

# gsub() - global substitution within awk
echo "the cat sat on the mat" | awk '{gsub(/the/, "a"); print}'
a cat sat on a mat

# split() - split string into array
awk 'BEGIN {
  n = split("a:b:c:d", arr, ":")
  for (i = 1; i &lt;= n; i++) print arr[i]
}'
a
b
c
d</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> Use <code>awk -F'\\t'</code> for tab-separated files and <code>awk -F','</code> for CSV files. For more complex CSV parsing (handling quoted fields with commas inside), consider using the <code>fpate</code> tool or a proper CSV parser, since simple field splitting cannot handle embedded delimiters.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> In awk, <strong>array indices start at 1</strong>, not 0. Fields are numbered <code>$1</code>, <code>$2</code>, etc. (there is no <code>$0</code> for the first field — <code>$0</code> is the entire line). This is different from most programming languages where arrays start at 0. This 1-based indexing comes from awk's design as a text-processing tool where the "first field" should naturally be field 1.</div>

<p>Here are some practical awk one-liners for common text-processing tasks. These examples demonstrate awk's power and conciseness for real-world data manipulation.</p>

<div class="code-block"><pre><code># Sum values in the second column
awk '{sum += $2} END {print sum}' data.txt

# Find the average of the third column
awk '{sum += $3; count++} END {print sum/count}' data.txt

# Print unique values in the first column
awk '!seen[$1]++ {print $1}' data.txt

# Print lines longer than 80 characters
awk 'length &gt; 80' file.txt

# Reverse the order of fields in each line
awk '{for (i=NF; i&gt;0; i--) printf "%s ", $i; print ""}' file.txt

# Add line numbers
awk '{print NR, $0}' file.txt

# Print fields in reverse order with custom separator
awk -F: 'BEGIN {OFS=","} {print $3, $2, $1}' /etc/passwd

# Count occurrences of each value in column 1
awk '{count[$1]++} END {for (key in count) print key, count[key]}' data.txt</code></pre></div>
`
    },
    {
      title: 'cut, sort, uniq',
      content: `
<p>The trio of <strong>cut</strong>, <strong>sort</strong>, and <strong>uniq</strong> are among the most commonly used text-processing tools in Linux. While each performs a relatively simple task, their real power emerges when you combine them to extract, organize, and summarize data. Together, they handle many everyday data-processing needs that would otherwise require a spreadsheet or a script.</p>

<p>The <strong>cut</strong> command extracts specific sections from each line of input. It works in two modes: by <strong>field</strong> (using a delimiter) or by <strong>character position</strong>. The <code>-d</code> option specifies the delimiter (default is tab), and the <code>-f</code> option selects which fields to extract. The <code>-c</code> option selects characters by position.</p>

<div class="code-block"><pre><code># Extract fields from a colon-delimited file
echo "alice:30:engineer:NYC" | cut -d: -f1
alice

echo "alice:30:engineer:NYC" | cut -d: -f1,4
alice:NYC

echo "alice:30:engineer:NYC" | cut -d: -f2-3
30:engineer

# Extract characters by position
echo "2024-01-15" | cut -c1-4
2024

echo "2024-01-15" | cut -c6-7
01

# Extract a range of fields
cut -d, -f2-4 data.csv

# Extract the username from /etc/passwd
cut -d: -f1 /etc/passwd
root
daemon
bin
alice</code></pre></div>

<p>The <strong>sort</strong> command arranges lines in order. By default, it sorts alphabetically (lexicographically), but it can also sort numerically, in reverse, by a specific key field, and with custom delimiters. Sorting is often a prerequisite for <code>uniq</code>, which only detects adjacent duplicate lines.</p>

<div class="code-block"><pre><code># Basic alphabetical sort
echo -e "cherry\\napple\\nbanana" | sort
apple
banana
cherry

# Numeric sort (-n)
echo -e "9\\n100\\n2\\n50" | sort -n
2
9
50
100

# Reverse sort (-r)
echo -e "cherry\\napple\\nbanana" | sort -r
cherry
banana
apple

# Sort by a specific field (-k)
echo -e "Alice 85\\nBob 92\\nCarol 78" | sort -k2 -n
Carol 78
Alice 85
Bob 92

# Sort a CSV by the third column
sort -t, -k3 -n data.csv

# Unique sort (remove duplicates)
echo -e "apple\\nbanana\\napple\\ncherry\\nbanana" | sort -u
apple
banana
cherry</code></pre></div>

<p>The <strong>uniq</strong> command filters adjacent duplicate lines. It is almost always used after <code>sort</code> because <code>uniq</code> only removes duplicates that appear on consecutive lines. The most useful flag is <strong>-c</strong>, which prefixes each line with a count of how many times it appeared. This makes <code>sort | uniq -c</code> one of the most common and powerful patterns in Linux text processing.</p>

<div class="code-block"><pre><code># Basic uniq: remove adjacent duplicates
echo -e "apple\\napple\\nbanana\\nbanana\\nbanana\\ncherry" | uniq
apple
banana
cherry

# Count occurrences (-c)
echo -e "apple\\napple\\nbanana\\nbanana\\nbanana\\ncherry" | uniq -c
      2 apple
      3 banana
      1 cherry

# Show only duplicate lines (-d)
echo -e "apple\\napple\\nbanana\\ncherry\\ncherry" | uniq -d
apple
cherry

# Show only unique lines (-u) that have no duplicates
echo -e "apple\\napple\\nbanana\\ncherry\\ncherry" | uniq -u
banana

# The classic pattern: sort then uniq -c
echo -e "apple\\ncherry\\napple\\nbanana\\ncherry\\napple" | sort | uniq -c
      3 apple
      1 banana
      2 cherry</code></pre></div>

<p>Combining cut, sort, and uniq creates powerful data-processing pipelines. You can extract a field from structured data, sort it, and count occurrences — all in a single command. This pattern comes up constantly when analyzing logs, CSV files, and other structured text.</p>

<div class="code-block"><pre><code># Find the most common shell in /etc/passwd
cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn
     25 /bin/bash
     10 /usr/sbin/nologin
      3 /bin/zsh
      1 /bin/sync

# Count HTTP status codes in an Apache log
cut -d' ' -f9 access.log | sort | uniq -c | sort -rn
  15234 200
   2345 304
    891 404
    234 500

# Extract and count email domains
cut -d'@' -f2 emails.txt | sort | uniq -c | sort -rn
    120 gmail.com
     85 yahoo.com
     42 hotmail.com

# Find the top 5 most frequent IPs in a log
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -5
    845 192.168.1.100
    623 10.0.0.5
    412 172.16.0.1
    289 192.168.1.50
    156 10.0.0.25</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> When sorting IP addresses, standard alphabetical sort does not work correctly because "9.0.0.1" would sort after "10.0.0.1". Use <code>sort -V</code> (version sort) for proper IP address sorting, or use <code>sort -t. -k1,1n -k2,2n -k3,3n -k4,4n</code> to sort each octet numerically.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> <code>uniq</code> only removes <strong>adjacent</strong> duplicate lines. If identical lines are separated by other content, uniq will not detect them as duplicates. Always <code>sort</code> your data before piping to <code>uniq</code>. This is the single most common mistake people make with these tools.</div>

<p>These three tools also handle practical scenarios like cleaning up data files. For example, you can remove duplicate entries from a list, standardize the format of a file, and extract summary statistics. When you need more sophisticated processing — like computing averages or conditional logic — you can seamlessly transition to using awk within the same pipeline.</p>

<div class="code-block"><pre><code># Remove duplicate lines from a file (keeping one copy)
sort data.txt | uniq &gt; deduplicated.txt

# Extract usernames and sort them
cut -d: -f1 /etc/passwd | sort

# Find lines that appear more than once in a file
sort data.txt | uniq -d

# Count unique values in a column
cut -d',' -f3 data.csv | sort -u | wc -l

# Extract the date from a log and count entries per day
cut -d'[' -f2 access.log | cut -d':' -f1 | sort | uniq -c
   4523 15/Jan/2024
   3891 16/Jan/2024
   4102 17/Jan/2024</code></pre></div>
`
    },
    {
      title: 'wc (Word Count)',
      content: `
<p>The <strong>wc</strong> command (word count) is a simple but indispensable tool for counting things in text files and command output. Despite its name, wc does more than count words — it can count lines, words, characters, bytes, and even the length of the longest line. It is frequently used in pipelines to get quick statistics about data.</p>

<p>When you run <code>wc</code> without any options, it reports four numbers: the line count, word count, byte count, and filename. If you pipe data to wc (so there is no filename), it shows three numbers. If you specify multiple files, wc provides counts for each file plus a total at the end.</p>

<div class="code-block"><pre><code># Default wc output on a file
wc /etc/passwd
     42     107    2345 /etc/passwd
#     lines  words  bytes  filename

# wc on stdin (no filename shown)
echo "hello world" | wc
      1       2      12

# Multiple files with totals
wc file1.txt file2.txt
  10  25 150 file1.txt
  20  45 300 file2.txt
  30  70 450 total</code></pre></div>

<p>The most commonly used flag is <strong>-l</strong>, which counts only lines. This is extremely useful for counting the number of records in a file, the number of results from a command, or the number of matches from grep. Other flags include <strong>-w</strong> for word count, <strong>-c</strong> for byte count, <strong>-m</strong> for character count (different from bytes in multibyte encodings like UTF-8), and <strong>-L</strong> for the length of the longest line.</p>

<div class="code-block"><pre><code># Count lines
wc -l /var/log/syslog
1250 /var/log/syslog

# Count words
wc -l -w essay.txt
  50  350 essay.txt

# Count bytes vs characters (difference in UTF-8)
echo "caf\u{00E9}" | wc -c
6
echo "caf\u{00E9}" | wc -m
5

# Length of longest line (useful for formatting)
wc -L data.txt
    127 data.txt</code></pre></div>

<p>wc truly shines when combined with other commands through pipes. It is the standard way to answer "how many?" questions on the command line. Whether you want to know how many files are in a directory, how many matches a search returns, or how many unique values exist in a column, wc -l is usually part of the solution.</p>

<div class="code-block"><pre><code># Count files in a directory
ls | wc -l
42

# Count how many processes a user is running
ps -u alice | wc -l
8

# Count grep matches
grep -c "ERROR" app.log
# or equivalently:
grep "ERROR" app.log | wc -l
42

# Count unique values in a column
cut -d: -f7 /etc/passwd | sort -u | wc -l
4

# Count .py files in a project
find . -name "*.py" | wc -l
127</code></pre></div>

<p>You can also use wc to count specific patterns or events. By combining it with grep, you can count error messages, successful requests, or any other pattern in log files. This makes wc a lightweight but effective tool for log analysis and monitoring.</p>

<div class="code-block"><pre><code># Count HTTP 404 errors in a log
grep " 404 " access.log | wc -l
891

# Count failed SSH login attempts
grep "Failed password" /var/log/auth.log | wc -l
234

# Count lines added and removed in a git diff
git diff --stat
 src/main.py | 15 ++++++++-------
 src/utils.py |  3 ++-

# Count total lines of code in a project by language
find . -name "*.py" -exec wc -l {} + | tail -1
   15420 total

# Count words on each line (verify consistent format)
awk '{print NF}' data.txt | sort -u
5
# All lines have exactly 5 fields</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> When using <code>wc -l</code> to count items from a command, be aware that some commands add a header line. For example, <code>ps aux | wc -l</code> includes the header, so subtract 1 for the actual process count. Similarly, <code>ls | wc -l</code> may give unexpected results with filenames containing newlines. For robust file counting, use <code>find . -maxdepth 1 -type f | wc -l</code>.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> The difference between <code>-c</code> (bytes) and <code>-m</code> (characters) matters for multibyte encodings. In UTF-8, characters like \u{00E9} (\u{00E9}) take 2 bytes, while ASCII characters take 1 byte. If you are working with international text, use <code>-m</code> for character counts and <code>-c</code> for byte counts. For pure ASCII text, they are identical.</div>

<p>wc may seem simple compared to tools like awk or sed, but its simplicity is its strength. It does one thing and does it well — counting. Whether you are tracking the size of a dataset, monitoring log file growth, or validating data integrity, wc -l is often the first and fastest way to get the answer you need.</p>

<div class="code-block"><pre><code># Quick file size comparison
wc -c *.log
  45000 app.log
  12000 error.log
   8000 debug.log
  65000 total

# Count non-empty lines
grep -c "." file.txt
# or
awk 'NF' file.txt | wc -l

# Count lines matching a complex pattern
grep -E "^(ERROR|WARN)" app.log | wc -l
567

# Verify all CSV rows have the same number of fields
awk -F, '{print NF}' data.csv | sort -u | wc -l
1
# If result is 1, all rows have the same number of fields</code></pre></div>
`
    },
    {
      title: 'tee and xargs',
      content: `
<p>The <strong>tee</strong> and <strong>xargs</strong> commands solve two common problems in pipelines: <strong>tee</strong> lets you split output to both a file and stdout simultaneously, while <strong>xargs</strong> converts stdin into command-line arguments. Both are essential for building sophisticated command-line workflows.</p>

<p>The <strong>tee</strong> command reads from stdin and writes to both stdout and one or more files. Think of it as a T-junction in plumbing — it splits the data flow so one copy goes to a file and another continues down the pipeline. The name comes from the T-shape of a pipe tee fitting. Without tee, you would have to choose between saving output to a file or passing it to the next command — tee lets you do both.</p>

<div class="code-block"><pre><code># Save output to a file while displaying it
ls -la | tee filelist.txt
total 48
drwxr-xr-x 5 alice alice 4096 Jan 15 10:00 .
...

# tee in the middle of a pipeline
cat access.log | tee raw_output.log | grep "ERROR" | tee errors.log | wc -l
42

# Write to multiple files simultaneously
echo "Important message" | tee log1.txt log2.txt log3.txt
Important message

# Append to a file instead of overwriting (-a)
echo "New entry" | tee -a log.txt
New entry</code></pre></div>

<p>tee is particularly useful for <strong>debugging pipelines</strong>. By inserting <code>tee /dev/stderr</code> or <code>tee debug.log</code> at various points, you can inspect the data flowing through each stage without disrupting the pipeline. This is invaluable when a long pipeline is not producing the expected output.</p>

<div class="code-block"><pre><code># Debug a pipeline by inspecting intermediate results
cat data.txt | tee step1.txt | grep "active" | tee step2.txt | sort | tee step3.txt | uniq -c

# Send intermediate output to stderr for debugging
cat data.txt | tee /dev/stderr | sort | uniq
# You see both the unsorted data on stderr and the sorted unique data on stdout

# Log all commands and their output in a script
./build.sh 2&gt;&amp;1 | tee build.log
# Output appears on screen AND is saved to build.log</code></pre></div>

<p>The <strong>xargs</strong> command reads items from stdin and passes them as arguments to a command. This bridges the gap between tools that output lists (like <code>find</code>, <code>grep -l</code>, or <code>ls</code>) and commands that expect arguments rather than stdin. Without xargs, you would need to use shell loops or command substitution to achieve the same effect.</p>

<div class="code-block"><pre><code># Basic xargs: convert lines to arguments
echo "file1.txt file2.txt file3.txt" | xargs cat
# Equivalent to: cat file1.txt file2.txt file3.txt

# Use with find to process found files
find . -name "*.tmp" | xargs rm
# Removes all .tmp files found by find

# Confirm each action (-p)
find . -name "*.bak" | xargs -p rm
rm ./file1.bak?...   # Type y to confirm, n to skip

# Limit arguments per command (-n)
echo "a b c d e f" | xargs -n2 echo
a b
c d
e f</code></pre></div>

<p>The <strong>-I</strong> flag is one of xargs' most useful options. It lets you specify a placeholder that is replaced with each input item. This gives you precise control over where the argument appears in the command. The <strong>-n</strong> flag limits how many arguments are passed per command invocation, which is useful when the target command has argument limits.</p>

<div class="code-block"><pre><code># Use -I to place arguments precisely
find . -name "*.log" | xargs -I {} mv {} /var/log/archive/
# {} is replaced with each filename

# Rename files with a pattern
ls *.jpg | xargs -I {} convert {} -resize 50% small_{}

# Copy files to multiple directories
echo "dir1 dir2 dir3" | xargs -I {} cp important.txt {}

# Process each file individually with -n1
find . -name "*.py" | xargs -n1 python3 -m py_compile

# Build a complex command with -I
find . -name "*.conf" | xargs -I {} sh -c 'echo "Processing {}" && wc -l "{}"'</code></pre></div>

<p>A critical concern when using xargs is <strong>filenames with spaces and special characters</strong>. By default, xargs splits input on whitespace, which breaks filenames containing spaces. The solution is to use <strong>find -print0</strong> paired with <strong>xargs -0</strong> (or <code>--null</code>), which uses null characters as delimiters instead of whitespace. Since null characters cannot appear in filenames, this approach is completely safe.</p>

<div class="code-block"><pre><code># WRONG: breaks on filenames with spaces
find . -name "*.txt" | xargs rm
rm: cannot remove './my': No such file or directory
rm: cannot remove 'file.txt': No such file or directory

# CORRECT: use -print0 and -0
find . -name "*.txt" -print0 | xargs -0 rm

# Safe processing of found files
find /var/log -name "*.log" -print0 | xargs -0 wc -l

# Safe copy with xargs
find src -name "*.py" -print0 | xargs -0 -I {} cp {} backup/</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> Modern versions of <code>find</code> support <code>-exec ... +</code>, which works similarly to xargs but is built into find. For example, <code>find . -name "*.log" -exec wc -l {} +</code> passes all found files to a single wc command. This is often preferred over xargs because it handles special characters automatically. However, xargs is still more flexible when you need the argument placement control of <code>-I</code>.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> Always use <code>-print0</code> with <code>find</code> and <code>-0</code> with <code>xargs</code> when dealing with real-world filenames. Filenames can contain spaces, quotes, newlines, and other surprising characters. The null-delimited approach is the only safe way to handle arbitrary filenames. Make this a habit, even if your current files do not have spaces.</div>

<p>xargs can also enable <strong>parallel processing</strong> with the <strong>-P</strong> flag, which specifies the maximum number of commands to run simultaneously. This can dramatically speed up tasks that involve processing many independent files or making many network requests.</p>

<div class="code-block"><pre><code># Run up to 4 commands in parallel
find . -name "*.jpg" -print0 | xargs -0 -P4 -I {} convert {} -resize 50% small_{}

# Download URLs in parallel (4 at a time)
cat urls.txt | xargs -P4 -I {} wget {}

# Compress files in parallel
find . -name "*.log" -print0 | xargs -0 -P4 -I {} gzip {}

# Check SSL certificates for multiple domains in parallel
cat domains.txt | xargs -P8 -I {} sh -c 'echo "{}:" && echo | openssl s_client -connect "{}:443" 2>/dev/null | openssl x509 -noout -dates'</code></pre></div>
`
    },
    {
      title: 'Combining Text Tools',
      content: `
<p>The true power of Linux text tools emerges when you <strong>combine them</strong>. This is not an accident — it is the core of the <strong>Unix philosophy</strong>: write programs that do one thing well, use text as a universal interface, and let users combine tools to solve complex problems. Each tool we have covered — grep, sed, awk, cut, sort, uniq, wc, tee, xargs — is useful on its own, but together they form a remarkably powerful text-processing toolkit.</p>

<p>The key principle is that <strong>stdout of one command becomes stdin of the next</strong>. Since almost every Linux text tool reads from stdin and writes to stdout, you can chain them freely. This composability means you never need a single tool that does everything — you just need tools that work well together. The pipe operator <code>|</code> is the glue that makes this possible.</p>

<div class="code-block"><pre><code># A basic pipeline: extract, filter, sort, count
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10
   845 192.168.1.100
   623 10.0.0.5
   412 172.16.0.1
   289 192.168.1.50
   156 10.0.0.25

# This pipeline:
# 1. awk extracts the first field (IP address)
# 2. sort arranges IPs alphabetically
# 3. uniq -c counts consecutive duplicates
# 4. sort -rn sorts by count, highest first
# 5. head -10 shows only the top 10</code></pre></div>

<p><strong>Log file analysis</strong> is one of the most common applications of combined text tools. Server logs contain a wealth of information, but they are typically large and unstructured. By combining the right tools, you can quickly extract insights that would take much longer with a manual review or a spreadsheet.</p>

<div class="code-block"><pre><code># Find the top 10 most requested URLs
awk '{print $7}' access.log | sort | uniq -c | sort -rn | head -10
   5234 /index.html
   3456 /api/data
   2345 /style.css
   1234 /images/logo.png
    890 /about.html

# Find 404 errors and the pages they reference
grep " 404 " access.log | awk '{print $7}' | sort | uniq -c | sort -rn | head -10
    234 /old-page.html
    156 /deprecated-api/v1
     89 /missing-image.jpg

# Find the busiest hour in the log
awk '{print $4}' access.log | cut -d: -f2 | sort | uniq -c | sort -rn | head -5
   2345 14
   2102 10
   1987 11
   1876 15
   1654 09

# Calculate average response size for successful requests
awk '$9 == 200 {total += $10; count++} END {print "Average bytes:", int(total/count)}' access.log
Average bytes: 4523</code></pre></div>

<p><strong>CSV processing</strong> is another area where combining tools shines. While dedicated CSV parsers exist, simple pipelines often suffice for extracting and summarizing data from CSV files. The key is to use <code>cut</code> or <code>awk</code> with the appropriate delimiter.</p>

<div class="code-block"><pre><code># CSV: name,department,salary,city
# Find average salary by department
awk -F, 'NR&gt;1 {sum[$2]+=$3; count[$2]++} END {for (d in sum) printf "%s: $%.0f\\n", d, sum[d]/count[d]}' employees.csv
Engineering: $95000
Marketing: $72000
Sales: $68000

# Find the highest-paid employee in each department
sort -t, -k2,2 -k3,3rn employees.csv | awk -F, '!seen[$2]++ {print $2, $1, "$"$3}'
Engineering Alice $120000
Marketing Bob $95000
Sales Carol $88000

# Extract unique cities
awk -F, 'NR&gt;1 {print $4}' employees.csv | sort -u
Boston
Chicago
New York
San Francisco

# Count employees per city
awk -F, 'NR&gt;1 {print $4}' employees.csv | sort | uniq -c | sort -rn
     42 New York
     35 San Francisco
     28 Chicago
     15 Boston</code></pre></div>

<p>When building <strong>complex one-liners</strong>, start simple and add one tool at a time. Test each stage before adding the next. Use <code>tee</code> or redirect to a file to inspect intermediate results. If a one-liner becomes too complex, it is perfectly acceptable — and often preferable — to break it into a script with named variables and comments.</p>

<div class="code-block"><pre><code># Step-by-step pipeline construction
# Step 1: Extract data
awk '{print $1, $9, $10}' access.log

# Step 2: Filter for errors
awk '{print $1, $9, $10}' access.log | grep -E " [45][0-9]{2} "

# Step 3: Count by IP
awk '{print $1, $9, $10}' access.log | grep -E " [45][0-9]{2} " | awk '{print $1}' | sort | uniq -c

# Step 4: Sort and limit
awk '{print $1, $9, $10}' access.log | grep -E " [45][0-9]{2} " | awk '{print $1}' | sort | uniq -c | sort -rn | head -10

# Debug with tee at each stage
awk '{print $1, $9, $10}' access.log | tee /tmp/step1.txt | grep -E " [45][0-9]{2} " | tee /tmp/step2.txt</code></pre></div>

<p><strong>Troubleshooting pipelines</strong> is a skill in itself. Common issues include: unexpected empty output (usually a filter that is too strict), garbled output (often a delimiter mismatch), and slow performance (typically from sorting very large files or using inefficient patterns). When a pipeline does not work, break it down and test each stage individually.</p>

<div class="code-block"><pre><code># Troubleshooting: test each stage
# Does the first command produce output?
cat data.txt | head -3
# yes, output looks correct

# Does the filter work?
cat data.txt | grep "pattern" | head -3
# no output - maybe pattern is wrong?

# Try case-insensitive or simpler pattern
cat data.txt | grep -i "pattern" | head -3
# found it! The pattern had different capitalization

# Check for hidden characters (trailing whitespace, Windows line endings)
cat data.txt | sed -n 'l' | head -3
line one\r$
line two\r$
# Ah, Windows CRLF line endings! Fix with:
cat data.txt | tr -d '\\r' | grep "pattern"</code></pre></div>

<div class="pro-tip"><strong>\u{1F4A1} Pro Tip:</strong> When building complex pipelines, consider saving them as shell scripts or shell functions. A function like <code>topips() { awk '{print $1}' "$1" | sort | uniq -c | sort -rn | head -10; }</code> turns a one-liner into a reusable command. Add it to your <code>~/.bashrc</code> so it is always available. This saves you from re-typing or searching your command history for frequently used pipelines.</div>

<div class="important"><strong>\u{26A0}\u{FE0F} Important:</strong> When pipelines process large files, be mindful of <strong>performance</strong>. Sorting is often the bottleneck — it requires reading all input before producing output. If you can filter before sorting (e.g., <code>grep "pattern" | sort</code> instead of <code>sort | grep "pattern"</code>), you sort less data and the pipeline runs faster. Also, using <code>LC_ALL=C</code> before sort can significantly speed up sorting of ASCII data by disabling locale-aware comparison.</div>

<p>Best practices for working with text tools include: always test with a small sample before running against a large file, use <code>head</code> to preview data before processing, quote your variables and patterns to prevent shell expansion, handle special characters in filenames with <code>-print0</code> and <code>-0</code>, and document complex pipelines with comments. Remember that clarity is more important than cleverness — a readable pipeline that you understand is better than an impenetrable one-liner.</p>

<div class="code-block"><pre><code># Best practice: use head to preview before processing
head -5 access.log
# Verify the format looks correct, then run the full pipeline

# Best practice: set locale for consistent sorting
LC_ALL=C sort largefile.txt &gt; sorted.txt

# Best practice: handle filenames safely
find . -type f -print0 | xargs -0 grep "pattern"

# Best practice: quote patterns to prevent shell interpretation
grep "file[0-9]\.txt" document.txt
# Without quotes, the shell might expand the glob before grep sees it

# Best practice: save useful pipelines as functions
topips() {
  awk '{print $1}' "$1" | sort | uniq -c | sort -rn | head "\${2:-10}"
}
# Usage: topips access.log 20  (top 20 IPs)</code></pre></div>
`
    }
  ]
};

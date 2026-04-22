const questions = [
  {
    q: "Which of the following best describes concurrency on a uniprocessor system?",
    options: [
      "Executing multiple tasks at the exact same instant",
      "Managing and interleaving multiple tasks over the same time period",
      "Running a single task until completion before starting another",
      "Using multiple cores to share the workload",
    ],
    ans: "Managing and interleaving multiple tasks over the same time period",
  },
  {
    q: "In the process state diagram, what does the 'Ready' state represent?",
    options: [
      "The process is currently using the CPU",
      "The process is waiting for an I/O event to complete",
      "The process has all necessary resources and is waiting for CPU allocation",
      "The process has finished execution and is releasing resources",
    ],
    ans: "The process has all necessary resources and is waiting for CPU allocation",
  },
  {
    q: "Why is a direct transition from 'Suspend' to 'Running' considered illegal?",
    options: [
      "The CPU cannot communicate with the disk",
      "A process must first be moved into main memory (Ready state) before being dispatched",
      "Suspended processes are automatically terminated",
      "Only the kernel can run suspended tasks",
    ],
    ans: "A process must first be moved into main memory (Ready state) before being dispatched",
  },
  {
    q: "Which transition is impossible in a standard 5-state process model?",
    options: [
      "Running -> Ready",
      "Ready -> Running",
      "Blocked -> Running",
      "Blocked -> Ready",
    ],
    ans: "Blocked -> Running",
  },
  {
    q: "The Many-to-One multithreading model is most advantageous in which environment?",
    options: [
      "A supercomputer with 1024 cores",
      "A standard multiprocessor server",
      "A uniprocessor (single-core) system",
      "A distributed cloud network",
    ],
    ans: "A uniprocessor (single-core) system",
  },
  {
    q: "At what point are a thread's register context and stack typically allocated?",
    options: [
      "When the program is compiled",
      "When the thread is spawned (created)",
      "When the process terminates",
      "When the user logs in",
    ],
    ans: "When the thread is spawned (created)",
  },
  {
    q: "Which component is responsible for saving the state of a process so it can be resumed later?",
    options: [
      "The Compiler",
      "The Context Switcher (part of the OS Scheduler)",
      "The Hard Drive",
      "The Application Software",
    ],
    ans: "The Context Switcher (part of the OS Scheduler)",
  },
  {
    q: "What is the correct hierarchy of system involvement when a user opens a web-based video?",
    options: [
      "Hardware -> OS -> Driver -> App",
      "App -> Browser -> OS -> Driver -> Hardware",
      "Driver -> App -> Hardware -> OS",
      "OS -> Driver -> Hardware -> App",
    ],
    ans: "App -> Browser -> OS -> Driver -> Hardware",
  },
  {
    q: "Which part of the process user space is typically modifiable by the process itself?",
    options: [
      "The Code Segment",
      "The Program Counter",
      "The Data Segment",
      "The Instruction Register",
    ],
    ans: "The Data Segment",
  },
  {
    q: "What occurs when two or more processes attempt to modify shared data at the same time?",
    options: ["Deadlock", "Race Condition", "Starvation", "Thrashing"],
    ans: "Race Condition",
  },
  {
    q: "Is mutual exclusion required when multiple processes are accessing a read-only file?",
    options: [
      "Yes, to prevent file corruption",
      "No, because the data is not being modified",
      "Only if the processes are from different users",
      "Yes, but only in Linux",
    ],
    ans: "No, because the data is not being modified",
  },
  {
    q: "What is the main danger of a non-atomic 'check-and-set' operation?",
    options: [
      "It uses too much memory",
      "Two processes might both pass the check and enter the critical section simultaneously",
      "It causes the CPU to overheat",
      "It prevents the system from booting",
    ],
    ans: "Two processes might both pass the check and enter the critical section simultaneously",
  },
  {
    q: "A 'Spin Lock' is most similar to which real-world scenario?",
    options: [
      "Waiting in a lobby for a receptionist to call your name",
      "Constantly checking a locked door handle to see if it has been opened",
      "Leaving a message on an answering machine",
      "Scheduling an appointment for next week",
    ],
    ans: "Constantly checking a locked door handle to see if it has been opened",
  },
  {
    q: "Why is a Mutex generally preferred over a Spin Lock for long-duration tasks?",
    options: [
      "Mutexes are easier to program",
      "Spin Locks waste CPU cycles by 'busy-waiting'",
      "Mutexes don't require hardware support",
      "Spin Locks only work in Android",
    ],
    ans: "Spin Locks waste CPU cycles by 'busy-waiting'",
  },
  {
    q: "What is the primary difference between a Counting Semaphore and a Binary Semaphore?",
    options: [
      "Counting semaphores are faster",
      "Binary semaphores can only have values of 0 or 1",
      "Counting semaphores are only used for memory",
      "There is no functional difference",
    ],
    ans: "Binary semaphores can only have values of 0 or 1",
  },
  {
    q: "In a binary semaphore system, what is the value of S immediately after a process calls signal(S)?",
    options: ["-1", "0", "1", "2"],
    ans: "1",
  },
  {
    q: "What does 'Bounded Waiting' ensure in a synchronization solution?",
    options: [
      "That no process ever has to wait",
      "That there is a limit on the number of times other processes can enter the critical section before a waiting process gets in",
      "That all processes enter the critical section at the same time",
      "That the system never crashes",
    ],
    ans: "That there is a limit on the number of times other processes can enter the critical section before a waiting process gets in",
  },
  {
    q: "How does a Monitor differ from a Semaphore?",
    options: [
      "Monitors are lower-level hardware instructions",
      "Monitors are high-level language constructs that encapsulate synchronization automatically",
      "Semaphores are only used in Windows",
      "Monitors do not allow waiting",
    ],
    ans: "Monitors are high-level language constructs that encapsulate synchronization automatically",
  },
  {
    q: "In the Producer-Consumer problem, what is the result of swapping the order of wait(mutex) and wait(empty)?",
    options: [
      "The program runs faster",
      "It may lead to a deadlock (Producer holds mutex while waiting for an empty slot)",
      "It has no effect on the logic",
      "The buffer size doubles",
    ],
    ans: "It may lead to a deadlock (Producer holds mutex while waiting for an empty slot)",
  },
  {
    q: "When a Mutex is released, how does the next waiting process return to execution?",
    options: [
      "It 'spins' until it sees the lock is free",
      "The OS moves it from the Blocked queue to the Ready queue",
      "It restarts the entire program",
      "It bypasses the scheduler",
    ],
    ans: "The OS moves it from the Blocked queue to the Ready queue",
  },
  {
    q: "What is a 'Rendezvous' in the context of Inter-Process Communication?",
    options: [
      "A point where two processes must both be present to exchange data",
      "A way to terminate a process",
      "A type of memory fragmentation",
      "An error in the page table",
    ],
    ans: "A point where two processes must both be present to exchange data",
  },
  {
    q: "What are the two primary models of Inter-Process Communication (IPC)?",
    options: [
      "Paging and Segmentation",
      "Shared Memory and Message Passing",
      "FIFO and LRU",
      "Internal and External",
    ],
    ans: "Shared Memory and Message Passing",
  },
  {
    q: "Which of the following is NOT one of the four Coffman conditions for deadlock?",
    options: [
      "Mutual Exclusion",
      "Hold and Wait",
      "Preemption",
      "Circular Wait",
    ],
    ans: "Preemption",
  },
  {
    q: "What does the 'Circular Wait' condition imply?",
    options: [
      "A process is waiting for its own resource",
      "A closed chain of processes exists where each process holds a resource needed by the next",
      "The CPU is running in a loop",
      "The system is restarting",
    ],
    ans: "A closed chain of processes exists where each process holds a resource needed by the next",
  },
  {
    q: "If a Resource Allocation Graph (RAG) contains a cycle and each resource has only one instance, what is true?",
    options: [
      "A deadlock may exist",
      "A deadlock definitely exists",
      "The system is in a safe state",
      "No deadlock is possible",
    ],
    ans: "A deadlock definitely exists",
  },
  {
    q: "What is the core difference between Deadlock Prevention and Deadlock Avoidance?",
    options: [
      "Prevention is used in Linux, Avoidance in Windows",
      "Prevention eliminates one of the four Coffman conditions; Avoidance checks for safe states before granting requests",
      "Prevention happens after a deadlock; Avoidance happens before",
      "They are the same thing",
    ],
    ans: "Prevention eliminates one of the four Coffman conditions; Avoidance checks for safe states before granting requests",
  },
  {
    q: "The Banker’s Algorithm is a strategy for:",
    options: [
      "Deadlock Detection",
      "Deadlock Prevention",
      "Deadlock Avoidance",
      "Deadlock Recovery",
    ],
    ans: "Deadlock Avoidance",
  },
  {
    q: "A system is in a 'Safe State' if:",
    options: [
      "No deadlock has occurred yet",
      "There is a sequence of processes that can all finish using remaining resources",
      "All processes are blocked",
      "The antivirus is running",
    ],
    ans: "There is a sequence of processes that can all finish using remaining resources",
  },
  {
    q: "In the Banker’s Algorithm, how is the 'Need' matrix calculated?",
    options: [
      "Max + Allocation",
      "Max - Allocation",
      "Available - Max",
      "Allocation / Max",
    ],
    ans: "Max - Allocation",
  },
  {
    q: "How does Deadlock Detection differ from Avoidance?",
    options: [
      "Detection is more expensive",
      "Detection allows deadlocks to happen and then identifies them; Avoidance tries to never let them happen",
      "Detection only works for single-core systems",
      "Detection is only used in mobile OS",
    ],
    ans: "Detection allows deadlocks to happen and then identifies them; Avoidance tries to never let them happen",
  },
  {
    q: "Which of the following is a valid deadlock recovery technique?",
    options: [
      "Increasing the RAM",
      "Terminating one or more processes involved in the deadlock",
      "Disabling the page table",
      "Reinstalling the OS",
    ],
    ans: "Terminating one or more processes involved in the deadlock",
  },
  {
    q: "How does 'Starvation' differ from 'Deadlock'?",
    options: [
      "Starvation is faster",
      "Deadlock involves a circular block; Starvation involves a process waiting indefinitely while others are served",
      "Starvation only happens in Paging",
      "Deadlock is only a software issue",
    ],
    ans: "Deadlock involves a circular block; Starvation involves a process waiting indefinitely while others are served",
  },
  {
    q: "What is the difference between a Logical address and a Physical address?",
    options: [
      "Logical is on the disk; Physical is in RAM",
      "Logical is generated by the CPU; Physical is the actual location in memory hardware",
      "Physical is generated by the user; Logical by the OS",
      "There is no difference",
    ],
    ans: "Logical is generated by the CPU; Physical is the actual location in memory hardware",
  },
  {
    q: "In Paging, what is the relationship between 'Pages' and 'Frames'?",
    options: [
      "Pages are physical; Frames are logical",
      "Pages are logical blocks of a process; Frames are physical blocks of RAM",
      "They are different names for the same thing",
      "Pages are used in iOS, Frames in Android",
    ],
    ans: "Pages are logical blocks of a process; Frames are physical blocks of RAM",
  },
  {
    q: "Which type of fragmentation is most common in a Paged memory system?",
    options: [
      "External Fragmentation",
      "Internal Fragmentation",
      "Data Fragmentation",
      "Segment Fragmentation",
    ],
    ans: "Internal Fragmentation",
  },
  {
    q: "What is the purpose of the Page Table Base Register (PTBR)?",
    options: [
      "To store the entire page table",
      "To point to the starting location of the page table in memory",
      "To count page faults",
      "To speed up the CPU",
    ],
    ans: "To point to the starting location of the page table in memory",
  },
  {
    q: "What is the main benefit of a Translation Lookaside Buffer (TLB)?",
    options: [
      "It increases the size of RAM",
      "It reduces the time needed to translate a logical address to a physical address",
      "It replaces the need for a page table",
      "It prevents deadlocks",
    ],
    ans: "It reduces the time needed to translate a logical address to a physical address",
  },
  {
    q: "How is a logical address represented in a Segmented system?",
    options: [
      "(Page Number, Offset)",
      "(Segment Number, Offset)",
      "(Base, Limit)",
      "(Frame Number, Page Number)",
    ],
    ans: "(Segment Number, Offset)",
  },
  {
    q: "Why would an OS use 'Segmentation with Paging'?",
    options: [
      "To make the system more complex",
      "To get the logical benefits of segmentation while avoiding external fragmentation through paging",
      "Because paging is obsolete",
      "To support 16-bit applications",
    ],
    ans: "To get the logical benefits of segmentation while avoiding external fragmentation through paging",
  },
  {
    q: "What does the 'Compaction' process do?",
    options: [
      "It compresses files on the disk",
      "It moves all memory contents to one end of RAM to create a single large hole of free space",
      "It deletes unused processes",
      "It increases the page size",
    ],
    ans: "It moves all memory contents to one end of RAM to create a single large hole of free space",
  },
  {
    q: "What is the first step the OS takes when a Page Fault occurs?",
    options: [
      "Restarts the computer",
      "Checks the internal table to see if the reference was valid",
      "Deletes the process",
      "Increases the CPU clock speed",
    ],
    ans: "Checks the internal table to see if the reference was valid",
  },
  {
    q: "How does Virtual Memory allow a program larger than physical RAM to run?",
    options: [
      "It compresses the code",
      "It only keeps the currently needed parts (pages) of the program in RAM",
      "It uses the GPU as memory",
      "It splits the program into two computers",
    ],
    ans: "It only keeps the currently needed parts (pages) of the program in RAM",
  },
  {
    q: "Which placement policy puts a process in the smallest hole that is big enough?",
    options: ["First-Fit", "Best-Fit", "Worst-Fit", "Next-Fit"],
    ans: "Best-Fit",
  },
  {
    q: "How does the FIFO page replacement algorithm decide which page to evict?",
    options: [
      "The smallest page",
      "The page that has been in memory the longest",
      "The page that was used last",
      "A random page",
    ],
    ans: "The page that has been in memory the longest",
  },
  {
    q: "What is Belady’s Anomaly?",
    options: [
      "Page faults decrease as memory size increases",
      "Page faults increase even when more frames are added (in FIFO)",
      "The CPU runs faster when memory is full",
      "A deadlock caused by paging",
    ],
    ans: "Page faults increase even when more frames are added (in FIFO)",
  },
  {
    q: "How does the Least Recently Used (LRU) algorithm work?",
    options: [
      "It evicts the page that has not been used for the longest period of time",
      "It evicts the newest page",
      "It evicts pages that are read-only",
      "It evicts pages with the highest ID",
    ],
    ans: "It evicts the page that has not been used for the longest period of time",
  },
  {
    q: "Why is the 'Optimal' page replacement algorithm impossible to implement?",
    options: [
      "It requires too much RAM",
      "It requires knowledge of future page references",
      "It is too slow",
      "No computer supports it",
    ],
    ans: "It requires knowledge of future page references",
  },
  {
    q: "What is the 'Clock' algorithm an approximation of?",
    options: ["FIFO", "LRU", "Optimal", "Best-Fit"],
    ans: "LRU",
  },
  {
    q: "What does the 'Working Set' of a process represent?",
    options: [
      "The total size of the process on disk",
      "The collection of pages the process is actively using at a given time",
      "The set of all available frames in RAM",
      "The list of all processes in the system",
    ],
    ans: "The collection of pages the process is actively using at a given time",
  },
  {
    q: "What is a symptom of 'Thrashing'?",
    options: [
      "High CPU utilization",
      "Low CPU utilization because the system is busy swapping pages in and out",
      "The monitor turns off",
      "The hard drive stops spinning",
    ],
    ans: "Low CPU utilization because the system is busy swapping pages in and out",
  },
  {
    q: "Which specific OS uses the WSClock replacement algorithm?",
    options: ["Android", "Linux/Unix variants", "Windows 95", "DOS"],
    ans: "Linux/Unix variants",
  },
  {
    q: "In Windows NT, what is the role of the Hardware Abstraction Layer (HAL)?",
    options: [
      "To run applications",
      "To hide hardware differences from the OS kernel",
      "To manage the internet connection",
      "To format the hard drive",
    ],
    ans: "To hide hardware differences from the OS kernel",
  },
  {
    q: "Which part of the Windows NT structure handles I/O, objects, and memory management?",
    options: [
      "The BIOS",
      "The Executive",
      "The User Interface",
      "The File Explorer",
    ],
    ans: "The Executive",
  },
  {
    q: "What is the primary benefit of a Microkernel architecture?",
    options: [
      "It is larger and more powerful",
      "It is more reliable because most services run in user-space (failure of a service doesn't crash the kernel)",
      "It only works on small phones",
      "It is faster for gaming",
    ],
    ans: "It is more reliable because most services run in user-space (failure of a service doesn't crash the kernel)",
  },
  {
    q: "How does an Exokernel differ from a standard kernel?",
    options: [
      "It has no security",
      "It gives applications direct access to hardware resources while only managing protection",
      "it is only used in Windows",
      "It is a type of virtual machine",
    ],
    ans: "It gives applications direct access to hardware resources while only managing protection",
  },
  {
    q: "What is the Virtual File System (VFS) in Linux used for?",
    options: [
      "To create virtual disks",
      "To provide a standard interface for different types of file systems",
      "To hide files from the user",
      "To speed up the hard drive",
    ],
    ans: "To provide a standard interface for different types of file systems",
  },
  {
    q: "Which Linux VFS object contains all metadata about a file (except its name)?",
    options: ["Superblock", "Dentry", "Inode", "File object"],
    ans: "Inode",
  },
  {
    q: "What is the lowest layer of the Android OS stack?",
    options: [
      "Application Framework",
      "Libraries",
      "Linux Kernel",
      "Android Runtime",
    ],
    ans: "Linux Kernel",
  },
  {
    q: "What is the main improvement of ART (Android Runtime) over the older Dalvik?",
    options: [
      "It uses more battery",
      "It uses Ahead-of-Time (AOT) compilation for faster app performance",
      "It is only for 2D games",
      "It doesn't require a kernel",
    ],
    ans: "It uses Ahead-of-Time (AOT) compilation for faster app performance",
  },
  {
    q: "Why does Android include a Hardware Abstraction Layer (HAL)?",
    options: [
      "To make the phone look better",
      "To allow the Android framework to communicate with hardware without knowing the specific driver details",
      "To bypass the Linux kernel",
      "To encrypt user data",
    ],
    ans: "To allow the Android framework to communicate with hardware without knowing the specific driver details",
  },
  {
    q: "What are the four layers of the iOS architecture (from top to bottom)?",
    options: [
      "App, Web, Kernel, HW",
      "Cocoa Touch, Media, Core Services, Core OS",
      "Android, Windows, Linux, iOS",
      "User, Kernel, System, Hardware",
    ],
    ans: "Cocoa Touch, Media, Core Services, Core OS",
  },
  {
    q: "Which iOS layer is responsible for UIKit and touch-based feedback?",
    options: ["Core OS", "Core Services", "Media Layer", "Cocoa Touch Layer"],
    ans: "Cocoa Touch Layer",
  },
  {
    q: "Which iOS layer handles graphics, audio, and video frameworks?",
    options: ["Core OS", "Media Layer", "Cocoa Touch", "Core Services"],
    ans: "Media Layer",
  },
  {
    q: "What is the main characteristic of NUMA (Non-Uniform Memory Access)?",
    options: [
      "All memory is the same speed",
      "Memory access time depends on the memory's location relative to the processor",
      "It is only used in single-core PCs",
      "It has no local memory",
    ],
    ans: "Memory access time depends on the memory's location relative to the processor",
  },
  {
    q: "In a COMA (Cache Only Memory Architecture) system, what happens to data?",
    options: [
      "It is deleted after use",
      "It migrates to the local memory (attraction memory) of the processor that needs it",
      "it is stored only on the disk",
      "It stays in a central hub",
    ],
    ans: "It migrates to the local memory (attraction memory) of the processor that needs it",
  },
];
let currentIdx = 0;
let score = 0;
let timeLeft = 1800;
let timerInterval;

function startQuiz() {
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");
  showQuestion();
  startTimer();
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;
    document.getElementById("timer").innerText =
      `Time Left: ${mins}:${secs < 10 ? "0" : ""}${secs}`;
    if (timeLeft <= 0) endQuiz();
  }, 1000);
}

function showQuestion() {
  const q = questions[currentIdx];
  document.getElementById("progress").innerText =
    `Question ${currentIdx + 1} of 65`;
  document.getElementById("question-text").innerText = q.q;
  const container = document.getElementById("options-container");
  container.innerHTML = "";
  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => selectOption(btn, opt);
    container.appendChild(btn);
  });
}

function selectOption(btn, selected) {
  const correct = questions[currentIdx].ans;
  const btns = document.querySelectorAll(".option-btn");
  btns.forEach((b) => (b.disabled = true));

  if (selected === correct) {
    score++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    btns.forEach((b) => {
      if (b.innerText === correct) b.classList.add("correct");
    });
  }

  setTimeout(() => {
    currentIdx++;
    if (currentIdx < questions.length) showQuestion();
    else endQuiz();
  }, 1500);
}

function endQuiz() {
  clearInterval(timerInterval);
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");
  document.getElementById("score-text").innerText =
    `Your Score: ${score} / 65 (${Math.round((score / 65) * 100)}%)`;
}

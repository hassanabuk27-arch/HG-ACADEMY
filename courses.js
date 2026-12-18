
/* HG ACADEMY - COURSES
   Faculties: 7
   Total Courses: 37
*/

window.HG_COURSES = {
  "Computer Engineering": [
    {
      id: "computer-fundamentals",
      title: "Computer Fundamentals",
      faculty: "Computer Engineering",
      level: "Beginner",
      duration: "8 Lessons",
      description: "A complete introduction to computers, their history, types, hardware, software, memory, processing and responsible use.",
      objectives: [
        "Explain what a computer is and how it works.",
        "Understand the history and development of computers.",
        "Identify different types of computers.",
        "Understand computer hardware and software.",
        "Explain input, processing, output and storage.",
        "Understand computer memory and storage devices.",
        "Recognise basic computer security principles."
      ],
      lessons: [
        {
          id: "lesson-1",
          title: "Introduction to Computers",
          explanation: `
A computer is an electronic device that receives data, processes it according to instructions, stores information and produces useful results.

A computer does not think like a human being. It follows instructions created by people through programs.

MAIN FUNCTIONS OF A COMPUTER

1. Input: Receiving data through devices such as keyboards, microphones and scanners.
2. Processing: Working on the received data according to instructions.
3. Output: Presenting the result through a monitor, printer or speaker.
4. Storage: Keeping data and information for future use.

DATA AND INFORMATION

Data refers to raw facts that have not yet been organised into meaningful form.

Information is data that has been processed and arranged to make it useful.

Example:
The numbers 20, 30 and 40 are data. Their average, 30, is information produced through processing.

CHARACTERISTICS OF COMPUTERS

- Speed: Computers can perform many operations quickly.
- Accuracy: They can produce accurate results when given correct instructions and data.
- Storage: They can store large amounts of information.
- Automation: They can perform programmed tasks automatically.
- Consistency: They can repeat tasks without becoming tired.

LIMITATIONS

Computers depend on instructions, electricity or power sources, functioning components and reliable information. Incorrect input or instructions can produce incorrect results.
          `,
          keyTerms: [
            {term: "Computer", definition: "An electronic device that processes data according to instructions."},
            {term: "Data", definition: "Raw facts that have not yet been processed."},
            {term: "Information", definition: "Processed data that has meaning."},
            {term: "Input", definition: "Data entered into a computer."},
            {term: "Processing", definition: "The operations performed on data."}
          ],
          example: "When a student enters examination scores into a computer, the scores are input data. The computer calculates the total and average, then displays the results as information.",
          activity: "Write five examples of computers used in everyday life. Explain one task each computer performs.",
          questions: [
            {question: "What is a computer?", answer: "An electronic device that receives and processes data according to instructions."},
            {question: "What is the difference between data and information?", answer: "Data is raw facts, while information is processed data with meaning."},
            {question: "Mention the four basic functions of a computer.", answer: "Input, processing, output and storage."}
          ]
        },
        {
          id: "lesson-2",
          title: "History and Generations of Computers",
          explanation: `
The development of computers happened over many years. Early calculating tools helped people perform mathematical tasks before electronic computers were developed.

IMPORTANT DEVELOPMENTS

1. Abacus: An early counting tool used for arithmetic.
2. Mechanical calculators: Machines designed to assist with calculations.
3. Early programmable ideas: Inventors developed concepts for machines that could follow instructions.
4. Electronic computers: These introduced electronic components for processing information.
5. Modern computers: Today's computers are smaller, faster and more powerful than many early machines.

GENERATIONS OF COMPUTERS

First Generation:
Used vacuum tubes. These machines were large, consumed much electricity and produced considerable heat.

Second Generation:
Used transistors, which were smaller and more reliable than vacuum tubes.

Third Generation:
Used integrated circuits, allowing many electronic components to be placed together.

Fourth Generation:
Used microprocessors, making personal computers more practical and widely available.

Fifth Generation:
Often associated with advanced computing developments such as artificial intelligence, natural language processing and parallel computing.

WHY COMPUTER HISTORY MATTERS

Studying computer history helps learners understand how technology changes and how earlier inventions contributed to modern digital systems.
          `,
          keyTerms: [
            {term: "Vacuum Tube", definition: "An electronic component used in early computers."},
            {term: "Transistor", definition: "A semiconductor device used to control electronic signals."},
            {term: "Integrated Circuit", definition: "A set of electronic components built onto a small chip."},
            {term: "Microprocessor", definition: "A processor implemented on an integrated circuit."}
          ],
          example: "A modern smartphone uses highly integrated electronic components and is far smaller than many early electronic computers.",
          activity: "Create a table showing the five computer generations, their major technology and one important feature of each.",
          questions: [
            {question: "Which technology was used in first-generation computers?", answer: "Vacuum tubes."},
            {question: "What replaced vacuum tubes in second-generation computers?", answer: "Transistors."},
            {question: "What made personal computers more practical in the fourth generation?", answer: "The development of microprocessors."}
          ]
        },
        {
          id: "lesson-3",
          title: "Types of Computers",
          explanation: `
Computers can be classified according to size, processing power, purpose and the type of work they perform.

1. SUPERCOMPUTERS

These are extremely powerful computers designed to perform complex calculations. They are used in scientific research, weather modelling and other demanding tasks.

2. MAINFRAME COMPUTERS

Mainframes are designed to process large volumes of data and support many users. Large organisations may use them for important business operations.

3. SERVERS

Servers provide services or information to other computers over a network. A web server, for example, can deliver website pages to visitors.

4. PERSONAL COMPUTERS

These are computers designed for individual use. Desktop computers and laptops are common examples.

5. MOBILE COMPUTERS

Smartphones and tablets are portable computers that support communication, learning, entertainment and productivity.

6. EMBEDDED COMPUTERS

These are built into other devices to control particular functions, such as systems in vehicles or household equipment.

Computers can also be classified as general-purpose or special-purpose systems.
          `,
          keyTerms: [
            {term: "Supercomputer", definition: "A very powerful computer for demanding calculations."},
            {term: "Mainframe", definition: "A large system designed to handle substantial workloads and many users."},
            {term: "Server", definition: "A computer or service that provides resources to other systems."},
            {term: "Embedded Computer", definition: "A computer built into another device."}
          ],
          example: "A laptop is a personal computer, while a computer built into a vehicle to manage a particular function is an embedded computer.",
          activity: "List six types of computers and explain where each type may be used.",
          questions: [
            {question: "Which computers are used for highly demanding scientific calculations?", answer: "Supercomputers."},
            {question: "What is a server?", answer: "A computer or service that provides resources to other computers."},
            {question: "Give one example of an embedded computer.", answer: "A computer system built into a vehicle or household appliance."}
          ]
        },
        {
          id: "lesson-4",
          title: "Computer Hardware",
          explanation: `
Hardware refers to the physical parts of a computer that can be seen and touched.

MAIN HARDWARE COMPONENTS

1. Central Processing Unit (CPU):
The CPU executes instructions and performs calculations. It is often described as the brain of the computer.

2. Motherboard:
The main circuit board that connects important computer components.

3. Random Access Memory (RAM):
Temporary working memory used by programs while they are running. Its contents are generally lost when power is removed.

4. Storage Drive:
A device used to keep files and programs for longer periods. Examples include hard disk drives and solid-state drives.

5. Input Devices:
Devices used to enter data, such as keyboards, mice and scanners.

6. Output Devices:
Devices that present results, such as monitors, printers and speakers.

7. Power Supply:
Provides electrical power to the components of a computer.

Hardware components work together. A computer needs compatible components and appropriate software to perform useful tasks.
          `,
          keyTerms: [
            {term: "Hardware", definition: "The physical components of a computer."},
            {term: "CPU", definition: "The central processing unit that executes instructions."},
            {term: "Motherboard", definition: "The main circuit board connecting computer components."},
            {term: "RAM", definition: "Temporary working memory used by active programs."},
            {term: "Storage Drive", definition: "A device used to store files and programs."}
          ],
          example: "When typing a document, the keyboard sends input, the CPU processes instructions, RAM supports active work and the monitor displays the document.",
          activity: "Draw a computer and label at least six hardware components. State the function of each.",
          questions: [
            {question: "What is computer hardware?", answer: "The physical parts of a computer."},
            {question: "What is the function of the CPU?", answer: "It executes instructions and performs calculations."},
            {question: "What is the difference between RAM and storage?", answer: "RAM provides temporary working memory, while storage keeps files for longer periods."}
          ]
        },
        {
          id: "lesson-5",
          title: "Computer Software",
          explanation: `
Software refers to the programs and instructions that tell computer hardware what to do.

TYPES OF SOFTWARE

1. SYSTEM SOFTWARE

System software manages computer hardware and provides a platform for applications.

Examples include operating systems and device drivers.

2. APPLICATION SOFTWARE

Application software helps users perform particular tasks.

Examples:
- Word processors.
- Spreadsheet programs.
- Web browsers.
- Presentation software.
- Educational applications.

3. UTILITY SOFTWARE

Utility programs help maintain, protect or manage computer systems. Examples include backup and security tools.

OPERATING SYSTEM

An operating system manages resources such as memory, files, devices and running programs.

Examples include Windows, Linux, macOS, Android and iOS.

SOFTWARE INSTALLATION AND UPDATES

Software should be obtained from trusted sources. Updates can correct errors, improve features and address security weaknesses.

Users should respect software licences and avoid installing suspicious programs.
          `,
          keyTerms: [
            {term: "Software", definition: "Programs and instructions used by a computer."},
            {term: "Operating System", definition: "System software that manages computer resources."},
            {term: "Application", definition: "Software designed to help users perform tasks."},
            {term: "Driver", definition: "Software that helps an operating system communicate with hardware."}
          ],
          example: "Android is an operating system. A browser installed on an Android phone is application software.",
          activity: "Write down five software applications you know and explain the task each one performs.",
          questions: [
            {question: "What is software?", answer: "Programs and instructions that tell a computer what to do."},
            {question: "Give two examples of operating systems.", answer: "Android and Windows."},
            {question: "What is application software?", answer: "Software designed to help users perform particular tasks."}
          ]
        },
        {
          id: "lesson-6",
          title: "Input, Processing, Output and Storage",
          explanation: `
The Input-Processing-Output-Storage model explains how a computer handles information.

INPUT

Input is the data entered into a computer. Examples include text typed on a keyboard, images captured by a camera and sound recorded by a microphone.

PROCESSING

Processing involves operations performed on input data. The CPU executes instructions to calculate, compare, organise or transform information.

OUTPUT

Output is the result produced by a computer. It may appear on a screen, come through speakers or be printed on paper.

STORAGE

Storage keeps data and information so they can be used later.

EXAMPLE

When a student calculates examination results:
1. Scores are entered as input.
2. The computer calculates the total.
3. The result is displayed as output.
4. The result may be saved for future reference.

This model is useful for understanding many computer systems.
          `,
          keyTerms: [
            {term: "Input", definition: "Data entered into a computer."},
            {term: "Processing", definition: "Operations performed on data."},
            {term: "Output", definition: "Information produced by a computer."},
            {term: "Storage", definition: "Keeping information for future use."}
          ],
          example: "A calculator receives numbers, performs a calculation and displays the answer.",
          activity: "Describe the input, processing, output and storage stages involved when preparing a school report on a computer.",
          questions: [
            {question: "What is input?", answer: "Data entered into a computer."},
            {question: "Which component commonly performs processing instructions?", answer: "The CPU."},
            {question: "What is output?", answer: "The result produced by a computer."}
          ]
        },
        {
          id: "lesson-7",
          title: "Computer Memory and Storage",
          explanation: `
Memory and storage allow computers to hold data and instructions.

PRIMARY MEMORY

RAM is working memory used by active programs. It is generally temporary.

ROM is non-volatile memory that stores information needed for particular system functions.

SECONDARY STORAGE

Secondary storage keeps information for longer periods.

Examples include:
- Hard Disk Drives (HDD).
- Solid-State Drives (SSD).
- USB flash drives.
- Memory cards.
- Optical discs.

UNITS OF STORAGE

A bit is a binary digit, either 0 or 1.
A byte commonly contains 8 bits.
Larger units include kilobytes, megabytes, gigabytes and terabytes.

RAM AND STORAGE ARE DIFFERENT

More RAM can help a computer handle more active tasks. More storage provides space for files, applications and other information.

BACKUP

A backup is an additional copy of important information. Backups help people recover data if the original copy becomes unavailable.
          `,
          keyTerms: [
            {term: "RAM", definition: "Temporary working memory."},
            {term: "ROM", definition: "Non-volatile memory used for particular system information."},
            {term: "HDD", definition: "A storage device that uses magnetic disks."},
            {term: "SSD", definition: "A storage device that uses flash memory."},
            {term: "Backup", definition: "An additional copy of information kept for recovery."}
          ],
          example: "A phone may have 4 GB of RAM and 64 GB of storage. These figures describe different resources and are not interchangeable.",
          activity: "Compare RAM, ROM, HDD and SSD in a table. Include their main purposes.",
          questions: [
            {question: "What is RAM?", answer: "Temporary working memory used by active programs."},
            {question: "What is secondary storage?", answer: "Storage used to keep information for longer periods."},
            {question: "Why are backups important?", answer: "They help recover information if the original data is lost or damaged."}
          ]
        },
        {
          id: "lesson-8",
          title: "Computer Security and Responsible Use",
          explanation: `
Computer security means protecting computer systems, accounts, networks and information from unauthorised access, damage or misuse.

COMMON SECURITY RISKS

- Malware: Harmful software that may damage systems or misuse information.
- Phishing: Deceptive messages designed to trick people into revealing information.
- Weak passwords: Passwords that are easy to guess.
- Unauthorised access: Access to systems or information without permission.
- Data loss: Information becoming unavailable or damaged.

BASIC PROTECTION

1. Use strong, unique passwords.
2. Enable multi-factor authentication where available.
3. Keep operating systems and applications updated.
4. Avoid suspicious links and unexpected attachments.
5. Back up important files.
6. Lock devices when not in use.
7. Use trusted networks and websites.

RESPONSIBLE COMPUTER USE

Respect other people's privacy, intellectual property and accounts. Do not access systems without permission or share private information carelessly.

DIGITAL CITIZENSHIP

Digital citizenship means using technology responsibly, respectfully and safely.
          `,
          keyTerms: [
            {term: "Cybersecurity", definition: "The protection of digital systems and information."},
            {term: "Malware", definition: "Software designed to cause harm or misuse a system."},
            {term: "Phishing", definition: "A deceptive attempt to obtain private information."},
            {term: "Backup", definition: "An additional copy of important data."},
            {term: "Digital Citizenship", definition: "Responsible and respectful use of digital technology."}
          ],
          example: "A student receives an unexpected message asking for an account password. The responsible action is not to share the password and to verify the message through an official channel.",
          activity: "Prepare a list of ten rules for safe and responsible computer use.",
          questions: [
            {question: "What is cybersecurity?", answer: "The protection of digital systems and information."},
            {question: "What is phishing?", answer: "A deceptive attempt to obtain private information."},
            {question: "Mention three ways to protect a computer account.", answer: "Use unique passwords, enable multi-factor authentication and avoid suspicious links."}
          ]
        }
      ],
      finalAssessment: [
        {question: "Define a computer.", answer: "An electronic device that receives and processes data according to instructions."},
        {question: "Name the four basic computer functions.", answer: "Input, processing, output and storage."},
        {question: "What technology was used in first-generation computers?", answer: "Vacuum tubes."},
        {question: "What is hardware?", answer: "The physical components of a computer."},
        {question: "What is software?", answer: "Programs and instructions used by a computer."},
        {question: "What is the role of an operating system?", answer: "It manages computer resources and provides services for applications."},
        {question: "Explain the difference between RAM and secondary storage.", answer: "RAM is temporary working memory; secondary storage keeps files for longer periods."},
        {question: "What is a backup?", answer: "An additional copy of information kept for recovery."},
        {question: "What is phishing?", answer: "A deceptive attempt to obtain private information."},
        {question: "Mention two responsible computer-use practices.", answer: "Respect privacy and use technology only with proper permission."}
      ],
      summary: "Students have studied the meaning and functions of computers, computer history, types of computers, hardware, software, data processing, memory, storage and basic cybersecurity. They should now be able to explain how computer systems work and how to use them responsibly."
    }
  ],
